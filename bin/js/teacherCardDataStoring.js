import {
    startCardOVerlay
} from '/bin/js/cardOverlay.js'

import {
    connectDraggingDetection
} from '/bin/js/dragAndDropSystem.js';

import { loadData, saveData } from "/bin/js/dataStorage.js";

let currentData

const teachersSubKey = "TEACHER_SUBKEY"



export function extractNameFromId(id, key) {
    const parts = id.split(key);
    return [parts[0], parts[1], parts[2]];
}

export function convertNameToId(fullName, key) {
    return fullName[0] + key + fullName[1] + key + fullName[2];
}

export function cleanStr(str, key) {
    str = str.trim().replace(/\s+/g, " ");
    const parts = str.split(" ");

    let concatenatedName = "";
    parts.forEach((element, index) => {
        if (index === 0) {
            concatenatedName += element;
        } else {
            concatenatedName += key + element;
        }
    });
    return concatenatedName;
}



export function removeTeacherData(id) {
    if (!currentData) {
        console.log("Attempted to remove entry, data has not been loaded.");
        return
    }

    if (!currentData[id]) {
        console.log("Unable to remove teacher data, the data doesn't exist")
        return;
    };
    delete currentData[id];
}

export function addTeacherData(id, recomendations) {
    if (!currentData) {
        console.log("Attempted to add entry, data has not been loaded.");
        return
    }

    let currentTeacherData = {
        "recomendations": recomendations
    }

    currentData[id] = currentTeacherData;
    return currentData[id];
}




export function removeTeacherCard(id, container) {
    const teacherCard = container.querySelector("#" + id);
    if (!teacherCard) {
        console.log("Unable to remove teacher card, the card doesn't exist")
        return;
    }
    
    teacherCard.remove();
}

export function addNewTeacherCard(id, data, container) {
    if (!data) {
        console.log("Unable to add teacher card, no Data is loaded");
        return;
    }

    if (container.querySelector("#" + id)) {
        removeTeacherCard(id, container)
    }
    
    const teacherCardTemplate = container.querySelector('#teacherCard-template');
    const newTeacherCard = teacherCardTemplate.cloneNode(true);
    newTeacherCard.id = id;

    const teacherCardName = newTeacherCard.querySelector(".teacherCard-name");
    teacherCardName.textContent = convertNameToId(extractNameFromId(id, "-")," ")
    
    container.append(newTeacherCard);
    newTeacherCard.style.display = "flex";
    newTeacherCard.style.userSelect = "none";
    newTeacherCard.style.webkitUserSelect = "none";


    
    if (!data.recomendations) return newTeacherCard;
    const dataReco = data.recomendations

    const teacherCardRecomendations = newTeacherCard.querySelector(".teacherCard-recomendations");
    const teacherCardRecomendationTemplate = teacherCardTemplate.querySelector('#teacherCard-recomendation-template');

   Object.values(dataReco || {}).forEach((recomendation) => {
        const newRecomendationCard = teacherCardRecomendationTemplate.cloneNode(true);
        newRecomendationCard.removeAttribute("id");
        newRecomendationCard.textContent = recomendation;
        teacherCardRecomendations.append(newRecomendationCard);
        newRecomendationCard.style.display = "flex";
    });

    // delete newTeacherCard.dataset.hasDragPointerDown; :::: If ever something is unable to be dragged, the issue is that maybe something has DragPointerDown even though no listener is active.
    connectDraggingDetection(newTeacherCard);
    return newTeacherCard;
}

export function removeTeacherCardData(id, container) {
    removeTeacherCard(id, container)
    removeTeacherData(id)
}

export function addTeacherCardData(id, recomendations, container) {
    let teacherData = addTeacherData(id, recomendations);
    return addNewTeacherCard(id, teacherData, container);
}


export function loadAllTeacherCards(teacherDatas, container) {
    Object.entries(teacherDatas).forEach(([id, data]) => {
      addNewTeacherCard(id, data, container)
    })
}

export function deleteAllTeacherData(container) {
    Object.entries(currentData).forEach(([id, data]) => {
        removeTeacherCardData(id, container)
    })
}





export function removeSubData(teacherData, dataType, storeId) {
    if (!teacherData[dataType]) return;
    delete teacherData[dataType][storeId];
}

export function addSubData(teacherData, dataType, storeId, storeValue) {
    if (teacherData[dataType]) {
        const subData = teacherData[dataType][storeId];
        console.log("newData ", subData);

        if (subData) {
            console.log("has data?")
            startCardOVerlay('teacherCardConflictDetected')
            return 2
        };
        teacherData[dataType][storeId] = storeValue;
        return 1;
    } else {
        teacherData[dataType] = {[storeId]: storeValue};
        return 1;
    }
    return 0;
}










export async function loadTeacherData() {
    currentData = await loadData(teachersSubKey, "/data/teacherData.json");
    return currentData
};

export function getTeacherData() {
    return currentData
}

export function saveTeacherData() {
    saveData(currentData, teachersSubKey)
}




export function parseCoordinate(coordString) {
  const matches = coordString.match(/-?\d+/g);

  if (!matches || matches.length < 4) {
    return null;
  }
  const [xs, x2s, ys, y2s] = matches.map(Number);
  return { xs, x2s, ys, y2s };
}

export function newCoordinate(xs, x2s, ys, y2s) {
    return "schedCell-{"+String(xs)+","+String(x2s)+"}-{"+String(ys)+","+String(y2s)+"}"
}




