import { 
    newCoordinate, 
    parseCoordinate, 
    removeSubData,
    addSubData,
    extractNameFromId,
    convertNameToId
} from "/bin/js/teacherCardDataStoring.js";

import { loadData, saveData } from "/bin/js/dataStorage.js";

import { connectDraggingDetection } from "/bin/js/dragAndDropSystem.js";


const schedSubKey = "SCHED_SUBKEY"

let currentSchedData
export let currentSchedId

export async function loadSchedData() {
    currentSchedData = await loadData(schedSubKey, "/data/scheduleData.json");
    return currentSchedData;
}

export function getSchedData() {
    return currentSchedData;
}

export function saveSchedData() {
    saveData(currentSchedData, schedSubKey);
}

export function deleteAllSchedData() {
    if (!currentSchedData) return;

    if (currentSchedId && currentSchedData[currentSchedId]) {
        currentSchedData[currentSchedId] = [];
    } else {
        currentSchedData = {};
    }
}





export const nCol = 6;
export const nRow = 21;

export const startingTime = 730;
export const endingTime = 1700;

export const minuteInterval = 30;

export const dayID = ["Mon", "Tue", "Wed", "Thur", "Fri"];


export function minToMilTime(totalMinutes) {
    const rounded = Math.round(totalMinutes);
    const hours = Math.floor(rounded / 60);
    const mins = rounded % 60;

    return hours * 100 + mins;
}

export function digitToMilTimeStr(milDigit) {
    let hours = Math.floor(milDigit / 100);
    let mins = milDigit % 100;

    hours += Math.floor(mins / 60);
    mins = mins % 60;

    return String(hours).padStart(2, "0") + ":" + String(mins).padStart(2, "0");
}

export function milToCivTime(time) {
    const [hourStr, min] = time.split(":");
    const hour24 = Number(hourStr);

    const period = hour24 >= 12 ? "PM" : "AM";
    const hour12 = hour24 % 12 || 12;

    return String(hour12) + ":" + String(min) + period;
}



export function generateNewCell(sched, template, x, x2, y, y2) {
    const newCell = template.cloneNode(true);
    sched.append(newCell)

    const xs = x.toString();
    const x2s = x2.toString();
    const ys = y.toString();
    const y2s = y2.toString();

    newCell.style.gridColumn = xs + " / span " + x2s;
    newCell.style.gridRow = ys + " / span " + y2s;

    newCell.removeAttribute("id");
    newCell.classList.add(newCoordinate(xs, x2s, ys, y2s));

    newCell.style.display = "flex";
    return newCell
}



export function newDataNewCell(sched, template, x, x2, y, y2, data, schedId, teacherId) {
    const posId = newCoordinate(x, x2, y, y2)


    addSchedDataEntry(schedId, teacherId)
    const successSubDataAdded = addSubData(data, "scheduleSlots", posId, schedId)
    if (successSubDataAdded == 0) {
        console.log("success? ", successSubDataAdded)
        
        return
    }
    if (successSubDataAdded == 2) {

        return
    }

    console.log("RAAAAAAHHHHHHHHHHHHHHHHHHHH::: ", currentSchedData[schedId])


    return generateNewCell(sched, template, x, x2, y, y2);
}



export function clearSchedOnDisplay(container) {
    if (!container) return;

    container
        .querySelectorAll(".cardCell:not(#cardCellTemplate)")
        .forEach((cell) => cell.remove());
}


export function switchSchedule(container, newSchedId, teacherDatas) {
    if (!currentSchedData) {
        console.log("Schedule data not loaded yet.");
        return;
    }

    console.log("CURRENT SCHED DATA: ", currentSchedData)
    console.log("CURRENT SCHED ID AND DATA: ", newSchedId, currentSchedData[newSchedId])

    if (!currentSchedData[newSchedId]) {
        currentSchedData[newSchedId] = [];
    }

    currentSchedId = newSchedId;

    clearSchedOnDisplay(container);
    loadSchedOnDisplay(container, newSchedId, teacherDatas);
}







export function generateSched(sched) {
    const permCellTemplate = sched.querySelector('#nonMovableCellTemplate');

    for (let x = 2; x < nCol+1; x++) {
        const newPermCell = generateNewCell(sched, permCellTemplate, x, 1, 1, 1)
        newPermCell.textContent = dayID[x-2];
    }
    for (let y = 2; y < nRow+1; y++) {
        const newPermCell = generateNewCell(sched, permCellTemplate, 1, 1, y, 1)
        newPermCell.textContent = milToCivTime(digitToMilTimeStr(startingTime + minToMilTime(minuteInterval*(y-2))))
    }
}








export function addSchedDataEntry(schedId, teacherId) {
    const schedTarget = currentSchedData[schedId];

    if (schedTarget) {
        if (schedTarget.includes(teacherId)) return;
        schedTarget.push(teacherId);
    } else {
        currentSchedData[schedId] = [teacherId];
    }
}



export function checkIfTheresRemainingSchedDataEntry(schedId, teacherData) {
  const teacherSchedSlots = teacherData?.["scheduleSlots"];
  if (!teacherSchedSlots) return false;

  return Object.entries(teacherSchedSlots).some(([coords, sched]) => {
    return sched === schedId;
  });
}



export function removeSchedDataEntry(schedId, teacherId) {
    const schedTarget = currentSchedData[schedId];

    if (!schedTarget) return;
    
    const findTeacherIdIndex = schedTarget.indexOf(teacherId);
    if (findTeacherIdIndex < 0) return;
    
    schedTarget.splice(findTeacherIdIndex, 1);
}

export function loadSchedOnDisplay(container, schedId, teacherDatas) {
    if (!currentSchedData) {
        console.log("Unable to load as data doesn't exist.")
        return;
    };

    const currentSched = currentSchedData[schedId];
    if (!currentSched) {
        console.log("Sched ID doesn't exist in data")
        return;
    }

     const cardCellTemplate = container.querySelector("#cardCellTemplate");

    if (!Array.isArray(currentSched)) {
        console.log("Expected an array, got:", typeof currentSched);
        return;
    }


    currentSched.forEach((teacherId) => {
        const teacherData = teacherDatas[teacherId];
        if (!teacherData) return;
        if (!teacherData["scheduleSlots"]) return;

        console.log("SCHED ID::: ", schedId)

        Object.entries(teacherData["scheduleSlots"]).forEach(([coordinateId, teacherSchedId]) => {
            if (teacherSchedId !== schedId) return;
            

            const coordinates = parseCoordinate(coordinateId);
            if (!coordinates) return;

            const newTeacherCell = generateNewCell(
                container,
                cardCellTemplate,
                coordinates.xs,
                coordinates.x2s,
                coordinates.ys,
                coordinates.y2s
            );


            newTeacherCell.id = teacherId;
            newTeacherCell.textContent = convertNameToId(extractNameFromId(teacherId, "-"), " ");
            newTeacherCell.style.pointerEvents = "auto";
            newTeacherCell.style.userSelect = "none";
            newTeacherCell.style.touchAction = "none";

            connectDraggingDetection(newTeacherCell);

        })
        
    })

}