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

//let firstLoadAddTeacher = false;
export default {
    addTeacher: function(element, elementMain) {
        const textAreaContent = elementMain.querySelector('.cardO-textAreaContent');
        if (!textAreaContent) return "textAreaContent doesn't exist";
        if (textAreaContent.value === '') return "text has no value. Invalid";

        let contentInfo = textAreaContent.value.trim()
        contentInfo = cleanStr(contentInfo.toUpperCase(), " ");
        let teacherId = convertNameToId(extractNameFromId(contentInfo, " "), "-")

        /*if (firstLoadAddTeacher === false) {
            firstLoadAddTeacher = true;
            loadTeacherData()
        };*/
        const teacherCardOverlay = document.querySelector(".teacherCardOverlay")
        

        let recomandationArr = [] // testing purpose
        addTeacherCardData(teacherId, recomandationArr, teacherCardOverlay)
        saveTeacherData();


        console.log(teacherId, 'Teacher ' + contentInfo + ' has been added to the database.')
        return "continue";
    },
    DelTeacherData: function(element, elementMain) {
        const teacherCardOverlay = document.querySelector(".teacherCardOverlay")
        
        console.log("----------------------------")
        deleteAllTeacherData(teacherCardOverlay)
        console.log("----------------------------")
        saveTeacherData();

        console.log(teacherCardOverlay)
        console.log('Sucessfuly deleted Teacher Data')
        return "continue";
    },
    teacherCardConflictDetected: function(element, elementMain) {
        console.log("Schedule conflict detected!")
    }
}