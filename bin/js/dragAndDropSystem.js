let dragging = false
let activeElement = null
let dragGhost = null
let activeElementLastCellX = 0
let activeElementLastCellX2 = 0
let activeElementLastCellY = 0
let activeElementLastCellY2 = 0

let firstMouseX = 0
let firstMouseY = 0

let detectIfBeingHeld_Enabled = false;
let detectIfMouseMoved_Enabled = false;
let detectIfNoLongerHolding_Enabled = false;

export let funcCheckList = []

export function checkValidDrop(element) {
    let dropOffZones = document.querySelectorAll(".dropZone");
    let elementBoundingBox = element.getBoundingClientRect();

    let elementCenterX = (elementBoundingBox.left + elementBoundingBox.right) / 2;
    let elementCenterY = (elementBoundingBox.top + elementBoundingBox.bottom) / 2;

    for (const dropOffZone of dropOffZones) {
        let zoneBoundingBox = dropOffZone.getBoundingClientRect();

        if (zoneBoundingBox.left < elementCenterX && 
            zoneBoundingBox.right > elementCenterX && 
            zoneBoundingBox.top < elementCenterY && 
            zoneBoundingBox.bottom > elementCenterY
        ) {
            return dropOffZone;
        }
    }

    return null;
}

function signalIfProperSetup() {
    if (detectIfBeingHeld_Enabled === false) return false;
    if (detectIfMouseMoved_Enabled === false) return false;
    if (detectIfNoLongerHolding_Enabled === false) return false;

    return true
}

// delete newTeacherCard.dataset.hasDragPointerDown; If ever something is unable to be dragged, the issue is that maybe something has DragPointerDown even though no listener is active.
export function connectDraggingDetection(element) {
    //console.log("Attaching drag to:", element, "Already attached?", element.dataset.hasDragPointerDown);
    if (element.dataset.hasDragPointerDown) return;

    element.addEventListener("pointerdown", (e) => {
        if (!signalIfProperSetup()) return;
        e.preventDefault();

        activeElement = element;
        dragging = true;
        firstMouseX = e.clientX;
        firstMouseY = e.clientY;

        // Clone onto document.body so overflow clipping never cuts off the dragged card
        const rect = element.getBoundingClientRect();
        dragGhost = element.cloneNode(true);
        dragGhost.removeAttribute("id");
        dragGhost.style.position = "fixed";
        dragGhost.style.left = `${rect.left}px`;
        dragGhost.style.top = `${rect.top}px`;
        dragGhost.style.width = `${rect.width}px`;
        dragGhost.style.height = `${rect.height}px`;
        dragGhost.style.margin = "0";
        dragGhost.style.zIndex = "9999";
        dragGhost.style.pointerEvents = "none";
        document.body.appendChild(dragGhost);

        activeElement.style.opacity = "0";
    });
    element.dataset.hasDragPointerDown = 'true';
}

export function detectIfBeingHeld(classNames) {
    detectIfBeingHeld_Enabled = true;

    Array.from(classNames).forEach(element => {
        connectDraggingDetection(element)
    });
}

export function detectIfMouseMoved() {
    detectIfMouseMoved_Enabled = true;

    document.addEventListener("pointermove", (e) => {
        if (!signalIfProperSetup()) return;
        if (!dragging) return

        let mouseDX = e.clientX - firstMouseX
        let mouseDY = e.clientY - firstMouseY

        firstMouseX = e.clientX
        firstMouseY = e.clientY

        dragGhost._x = (dragGhost._x | 0) + mouseDX
        dragGhost._y = (dragGhost._y | 0) + mouseDY

        dragGhost.style.transform = "translate("+dragGhost._x+"px, "+dragGhost._y+"px)"
    })
}

export function detectIfNoLongerHolding() {
    detectIfNoLongerHolding_Enabled = true;
    
    document.addEventListener("pointerup", () => {
        if (!signalIfProperSetup()) return;
        if (!dragging) return;

        activeElement.removeAttribute("dragging")
        const rect = dragGhost.getBoundingClientRect();
        const centerX = (rect.left + rect.right) / 2;
        const centerY = (rect.top + rect.bottom) / 2;

        const dropOffZone = checkValidDrop(dragGhost);
        let dontAppend = false;

        dragGhost.remove();
        dragGhost = null;
        activeElement.style.opacity = "";

        if (dropOffZone) {
            funcCheckList.forEach((func) => {
                if (func(activeElement, centerX, centerY, dropOffZone)) {
                    dontAppend = true;
                }
            });

            if (!dontAppend) {
                dropOffZone.append(activeElement);
            }
        }

        activeElement.style.transform = ''
        activeElement._x = 0
        activeElement._y = 0

        activeElement = null
        dragging = false
    })
}

export function setUpDragAndDrop(classNames) {
    if (signalIfProperSetup()) return;

    detectIfBeingHeld(classNames);
    detectIfMouseMoved();
    detectIfNoLongerHolding();
}