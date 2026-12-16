import {
    extractNameFromId,
    convertNameToId,
    cleanStr,
    removeTeacherData,
    addTeacherData,
    removeTeacherCard,
    addNewTeacherCard,
    removeTeacherCardData,
    addTeacherCardData,
    loadAllTeacherCards,
    deleteAllTeacherData,
    loadTeacherData,
    getTeacherData,
    saveTeacherData
} from "/bin/js/teacherCardDataStoring.js";

import {
    funcCheckList,
    connectDraggingDetection
} from '/bin/js/dragAndDropSystem.js';


const nCol = 6;
const nRow = 21;

const startingTime = 730;
const endingTime = 1700;

const minuteInterval = 30;

const dayID = ["Mon", "Tue", "Wed", "Thur", "Fri"];


function minToMilTime(totalMinutes) {
    const rounded = Math.round(totalMinutes);
    const hours = Math.floor(rounded / 60);
    const mins = rounded % 60;

    return hours * 100 + mins;
}

function digitToMilTimeStr(milDigit) {
    let hours = Math.floor(milDigit / 100);
    let mins = milDigit % 100;

    hours += Math.floor(mins / 60);
    mins = mins % 60;

    return String(hours).padStart(2, "0") + ":" + String(mins).padStart(2, "0");
}

function milToCivTime(time) {
    const [hourStr, min] = time.split(":");
    const hour24 = Number(hourStr);

    const period = hour24 >= 12 ? "PM" : "AM";
    const hour12 = hour24 % 12 || 12;

    return String(hour12) + ":" + String(min) + period;
}


function generateNewCell(sched, template, x, x2, y, y2) {
    const newCell = template.cloneNode(true);
    sched.append(newCell)

    const xs = x.toString();
    const x2s = x2.toString();
    const ys = y.toString();
    const y2s = y2.toString();

    newCell.style.gridColumn = xs + " / span " + x2s;
    newCell.style.gridRow = ys + " / span " + y2s;

    newCell.removeAttribute("id");
    newCell.classList.add("permCell-{"+xs+","+x2s+"}-{"+ys+","+y2s+"}");

    newCell.style.display = "flex";
    return newCell
}

function generateSched(sched) {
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



async function loadSchedOverlay() {
  const schedDisplayPlaceholder = document.querySelector('#schedDisplay-placeholder');
  console.log("h2")
  if (!schedDisplayPlaceholder) return;
  console.log("h3")

  try {
    const response = await fetch('/bin/html/schedDisplay.html');
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const html = await response.text();
    schedDisplayPlaceholder.innerHTML = html.trim();
    
    const scheduleOverlay = schedDisplayPlaceholder.querySelector('.scheduleOverlay')
    scheduleOverlay.style.display = "grid";
    return scheduleOverlay;

  } catch (err) {
    console.error('Failed to load navbar:', err);
  }
}

async function bindloadSchedOverlay() {
    const scheduleOverlay = await loadSchedOverlay();

    generateSched(scheduleOverlay)

    funcCheckList.push(function(element, posX, posY, dropOffZone) {
        if (dropOffZone !== scheduleOverlay) return false;

        const rect = scheduleOverlay.getBoundingClientRect();
        const localX = posX - rect.left;
        const localY = posY - rect.top;

        const colIndex = Math.floor((localX / rect.width) * nCol) + 1;
        const rowIndex = Math.floor((localY / rect.height) * nRow) + 1;

        const snapX = Math.max(2, Math.min(colIndex, nCol));
        const snapY = Math.max(2, Math.min(rowIndex, nRow));

        const cardCellTemplate = scheduleOverlay.querySelector("#cardCellTemplate");
        const newTeacherCell = generateNewCell(scheduleOverlay, cardCellTemplate, snapX, 1, snapY, 1);

        const elementId = element.id

        element.remove();

        newTeacherCell.id = elementId;
        newTeacherCell.textContent = convertNameToId(extractNameFromId(elementId, "-"), " ");
        newTeacherCell.style.pointerEvents = "auto";
        newTeacherCell.style.userSelect = "none";
        newTeacherCell.style.touchAction = "none";

        connectDraggingDetection(newTeacherCell);
        return true;
    });
}


bindloadSchedOverlay();