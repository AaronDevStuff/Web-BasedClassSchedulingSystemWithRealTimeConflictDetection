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
    saveTeacherData,
    removeSubData,
    addSubData,
    parseCoordinate,
    newCoordinate
} from "/bin/js/teacherCardDataStoring.js";


import {
    loadSchedData,
    getSchedData,
    saveSchedData,
    nCol,
    nRow,
    startingTime,
    endingTime,
    minuteInterval,
    dayID,
    minToMilTime,
    digitToMilTimeStr,
    milToCivTime,
    generateNewCell,
    newDataNewCell,
    generateSched,
    addSchedDataEntry,
    removeSchedDataEntry,
    loadSchedOnDisplay,
    clearSchedOnDisplay,
    currentSchedId,
    switchSchedule
} from "/bin/js/schedDataStoring.js"









import {
    funcCheckList,
    connectDraggingDetection
} from '/bin/js/dragAndDropSystem.js';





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
    const loadedSchedData = await loadSchedData();
    const teacherDatas = await loadTeacherData();

    console.log("LOADED: ", loadedSchedData)


    const [firstSchedId] = Object.entries(loadedSchedData)[0] || [];
    const initialSchedId = firstSchedId;

    const teacherDatasSetUp = getTeacherData();

    generateSched(scheduleOverlay);
    switchSchedule(scheduleOverlay, initialSchedId, teacherDatasSetUp);



    funcCheckList.push(function(element, posX, posY, dropOffZone) {
        if (dropOffZone !== scheduleOverlay) return false;

        const elementId = element.id;


        const rect = scheduleOverlay.getBoundingClientRect();
        const localX = posX - rect.left;
        const localY = posY - rect.top;

        const colIndex = Math.floor((localX / rect.width) * nCol) + 1;
        const rowIndex = Math.floor((localY / rect.height) * nRow) + 1;

        const snapX = Math.max(2, Math.min(colIndex, nCol));
        const snapY = Math.max(2, Math.min(rowIndex, nRow));

        const teacherDatas = getTeacherData();
        const teacherData = teacherDatas[elementId];


        const activeSchedId = currentSchedId || initialSchedId;

        const schedClass = [...element.classList].find(c => c.startsWith("schedCell-"));
        if (schedClass) {
            removeSubData(teacherData, "scheduleSlots", schedClass);
            removeSchedDataEntry(activeSchedId, elementId);
        }



        console.log("teacher DATA: ", teacherData);



        const cardCellTemplate = scheduleOverlay.querySelector("#cardCellTemplate");
        const newTeacherCell = newDataNewCell(scheduleOverlay, cardCellTemplate, snapX, 1, snapY, 1, teacherData, activeSchedId, elementId);


        if (!newTeacherCell) {
            console.log("unableCuzSubDataExist or newTeacherCell doesn't exist!!!!!!!!!!!!!!!!!!!!")
            return true;
        }

        console.log("teacher DATA 2 TEST: ", teacherDatas[elementId])

        if (element.parentElement === scheduleOverlay) {
            element.remove();
        }

        newTeacherCell.id = elementId;
        newTeacherCell.textContent = convertNameToId(extractNameFromId(elementId, "-"), " ");
        newTeacherCell.style.pointerEvents = "auto";
        newTeacherCell.style.userSelect = "none";
        newTeacherCell.style.touchAction = "none";

        connectDraggingDetection(newTeacherCell);
        saveTeacherData();
        saveSchedData();
        return true;
    });
}


bindloadSchedOverlay();