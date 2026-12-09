let teacherCards = document.querySelectorAll(".teacherCard")
let dropOffZones = document.querySelectorAll(".dropZone")


let dragging = false
let activeCard = null
let firstMouseX = 0
let firstMouseY = 0


function changeIfOverDropOff(card) {
    dropOffZones.forEach(dropOffZone => {
        let zoneBoundingBox = dropOffZone.getBoundingClientRect()
        let cardBoundingBox = card.getBoundingClientRect()

        let cardCenterX = (cardBoundingBox.left + cardBoundingBox.right) / 2
        let cardCenterY = (cardBoundingBox.top + cardBoundingBox.bottom) / 2



        if (zoneBoundingBox.left < cardCenterX && 
            zoneBoundingBox.right > cardCenterX && 
            zoneBoundingBox.top < cardCenterY && 
            zoneBoundingBox.bottom > cardCenterY &&
            card.parentElement !== dropOffZone
        ) {
            dropOffZone.appendChild(card)
        }

    })

    card.style.transform = ''
    card._x = 0
    card._y = 0
}



teacherCards.forEach(teacherCard => {
    teacherCard.addEventListener("pointerdown", (e) => {
        e.preventDefault()
        activeCard = teacherCard
        dragging = true
        firstMouseX = e.clientX
        firstMouseY = e.clientY
    })
})

document.addEventListener("pointermove", (e) => {
    if (!dragging) return

    let mouseDX = e.clientX - firstMouseX
    let mouseDY = e.clientY - firstMouseY

    firstMouseX = e.clientX
    firstMouseY = e.clientY

    activeCard._x = (activeCard._x | 0) + mouseDX
    activeCard._y = (activeCard._y | 0) + mouseDY

    activeCard.style.transform = `translate(${activeCard._x}px, ${activeCard._y}px)`
})

document.addEventListener("pointerup", () => {
    if (!dragging) return
    activeCard.removeAttribute("dragging")

    changeIfOverDropOff(activeCard)

    activeCard = null
    dragging = false
})