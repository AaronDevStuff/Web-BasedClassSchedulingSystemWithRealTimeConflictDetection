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
    loadAllTeacherCards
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

    console.log(currentData)

    if (!currentData) return;
    const teacherCardOverlay = document.querySelector(".teacherCardOverlay")
    loadAllTeacherCards(currentData, teacherCardOverlay)
}

bindloadTeacherCardOverlay();