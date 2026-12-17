import {
  setUpDragAndDrop,
  funcCheckList
} from '/bin/js/dragAndDropSystem.js';


import {
  removeSchedDataEntry,
  saveSchedData,
  currentSchedId,
  checkIfTheresRemainingSchedDataEntry
} from '/bin/js/schedDataStoring.js';


import {
    removeTeacherData,
    addTeacherData,
    removeTeacherCardData,
    addTeacherCardData,
    loadTeacherData,
    saveTeacherData,
    extractNameFromId,
    convertNameToId,
    cleanStr,
    getTeacherData,
    removeTeacherCard,
    addNewTeacherCard,
    loadAllTeacherCards,
    removeSubData,
    addSubData,
    parseCoordinate,
    newCoordinate
} from '/bin/js/teacherCardDataStoring.js';

async function loadTeacherCardOverlay() {
  const teacherCardOverlayPlaceholder = document.querySelector('.teacherCardOverlay-placeholder');
  if (!teacherCardOverlayPlaceholder) return;

  try {
    const response = await fetch('/bin/html/teacherCardOverlay.html');
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const html = await response.text();
    teacherCardOverlayPlaceholder.innerHTML = html.trim();
    
    const teacherCardOverlay = teacherCardOverlayPlaceholder.querySelector('.teacherCardOverlay')
    

    const teacherCardTemplate = teacherCardOverlay.querySelector('#teacherCard-template');
    const teacherCardRecomendationTemplate = teacherCardOverlay.querySelector('#teacherCard-recomendation-template');

    teacherCardTemplate.style.display = "none";
    teacherCardRecomendationTemplate.style.display = "none";

    return teacherCardOverlay;

  } catch (err) {
    console.error('Failed to load navbar:', err);
  }
}

async function bindloadTeacherCardOverlay() {
    const teacherCardOverlayPlaceholder = await loadTeacherCardOverlay();
    const currentData = await loadTeacherData();

    if (!currentData) return;
    const teacherCardOverlay = document.querySelector(".teacherCardOverlay")
    loadAllTeacherCards(currentData, teacherCardOverlay)

    const teacherCards = teacherCardOverlay.querySelectorAll(".teacherCard:not(#teacherCard-template)")

    setUpDragAndDrop(teacherCards)

    funcCheckList.push(function(element, posX, posY, dropOffZone) {

      console.log("--- DROP DEBUG ---");
      console.log("Dropped element:", element);
      console.log("element.id:", JSON.stringify(element.id));
      console.log("element.classList:", [...element.classList]);
      console.log("element.parentElement:", element.parentElement);
      console.log("dropOffZone:", dropOffZone);
      console.log("Matches teacherCardOverlay?:", dropOffZone === teacherCardOverlay);


      if (dropOffZone !== teacherCardOverlay) return false;
      if (element.parentElement === teacherCardOverlay) return true;

      const elementId = element.id;
      const teacherData = getTeacherData()[elementId];
      if (!teacherData) return false;

      const schedClass = [...element.classList].find(c => c.startsWith("schedCell-"));
      if (schedClass) {
          const schedId = teacherData.scheduleSlots[schedClass];
          removeSubData(teacherData, "scheduleSlots", schedClass);

          if (!checkIfTheresRemainingSchedDataEntry(schedId, teacherData)) {
            removeSchedDataEntry(schedId, elementId);
          }

          saveTeacherData();
          saveSchedData();
      }

      element.remove();

      const existingCard = teacherCardOverlay.querySelector(`.teacherCard#${CSS.escape(elementId)}`);
      if (!existingCard) {
          addNewTeacherCard(elementId, teacherData, teacherCardOverlay);
      }

      return true;
  });
}



bindloadTeacherCardOverlay();