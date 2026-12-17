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
    deleteAllTeacherData
} from '/bin/js/teacherCardDataStoring.js';

import {
    deleteAllSchedData,
    saveSchedData,
    switchSchedule
} from '/bin/js/schedDataStoring.js';

export default {
    addTeacher: function(element, elementMain) {
        const textAreaContent = elementMain.querySelector('.cardO-textAreaContent');
        if (!textAreaContent) return "textAreaContent doesn't exist";
        if (textAreaContent.value === '') return "text has no value. Invalid";

        let contentInfo = textAreaContent.value.trim();
        contentInfo = cleanStr(contentInfo.toUpperCase(), " ");
        let teacherId = convertNameToId(extractNameFromId(contentInfo, " "), "-");

        const teacherCardOverlay = document.querySelector(".teacherCardOverlay");

        let recomandationArr = []; // testing purpose
        addTeacherCardData(teacherId, recomandationArr, teacherCardOverlay);
        saveTeacherData();

        console.log(teacherId, 'Teacher ' + contentInfo + ' has been added to the database.');
        return "continue";
    },
    
    
    SwitchSchedData: function(element, elementMain) {
        const textAreaContent = elementMain.querySelector('.cardO-textAreaContent');
        if (!textAreaContent) return "textAreaContent doesn't exist";
        if (textAreaContent.value === '') return "text has no value. Invalid";

        let contentInfo = textAreaContent.value.trim();
        contentInfo = cleanStr(contentInfo.toUpperCase(), " ");
        let schedId = contentInfo.replace(/\s+/g, "-");

        const scheduleOverlay = document.querySelector(".scheduleOverlay");
        if (!scheduleOverlay) return "scheduleOverlay doesn't exist";

        scheduleOverlay.id = "schedule-" + schedId;

        const teacherDatas = getTeacherData();
        switchSchedule(scheduleOverlay, schedId, teacherDatas);
        saveSchedData();

        console.log(schedId, 'Switched to schedule ' + contentInfo);
        return "continue";
    },




    DelTeacherData: function(element, elementMain) {
        const teacherCardOverlay = document.querySelector(".teacherCardOverlay");
        
        console.log("----------------------------");
        deleteAllTeacherData(teacherCardOverlay);
        deleteAllSchedData();
        console.log("----------------------------");
        saveTeacherData();
        saveSchedData();

        console.log(teacherCardOverlay);
        console.log('Successfully deleted Teacher & Active Schedule Data');
        return "continue";
    },
    teacherCardConflictDetected: function(element, elementMain) {
        console.log("Schedule conflict detected!");
    }
}
