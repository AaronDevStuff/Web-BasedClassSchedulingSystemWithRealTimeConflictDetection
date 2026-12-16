import cardOverlayFunctions from './cardOverlayFunctions.js'

let cardOverlay
let cardOverlayJSON


  function close(element) {
    element.style.display = 'none';

    const cardOOptions = element.querySelector('.cardO-options');
     if (!cardOOptions) return;
    const optionButtonTemplate = element.querySelector('.cardO-options-buttonTemplate');
    const optionTextAreaTemplate = element.querySelector('.cardO-options-textAreaTemplate');

    Array.from(cardOOptions.children).forEach((optCard) => {
        if (optCard == optionButtonTemplate) return;
        if (optCard == optionTextAreaTemplate) return;

        optCard.remove();
    })
  }




async function loadCardOverlay() {
    const target = document.getElementById('cardOverlay-placeholder');
    if (!target) {
        console.error("Target is missing");
        return;
    }

    try {
        const response = await fetch('/bin/html/cardOverlay.html');
        if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
        }

        const html = await response.text();
        target.innerHTML = html.trim();
        
        const overlay = target.querySelector('.cardOverlay');
        const exitBtn = overlay.querySelector('.cardO-exitBtn');
        exitBtn.addEventListener('click', () => close(overlay));

        const optionButtonTemplate = overlay.querySelector('.cardO-options-buttonTemplate');
        const optionTextAreaTemplate = overlay.querySelector('.cardO-options-textAreaTemplate');

       optionButtonTemplate.style.display = 'none';
       optionTextAreaTemplate.style.display = 'none';

        close(overlay);
        return overlay;


    } catch (err) {
        console.error('Failed to load cardOverlay:', err);
    }
}




function connectData(element, elementMain, dataOptProperty) {
    const cardFunc = dataOptProperty.func;
    const cardListener = dataOptProperty.listener;
    if (!cardFunc) return;

    if (cardFunc === "close" && dataOptProperty.type == "button") {
        return element.addEventListener("click", () => {
            close(elementMain);
        })
    }

    if (!cardListener) return;

    if (cardOverlayFunctions[cardFunc]) {
        return element.addEventListener(cardListener, () => {
            
            let result = cardOverlayFunctions[cardFunc](element, elementMain);
            if (result !== "continue") {
                console.log("err:" + msg);
                return;
            };

            close(elementMain);
        });
    };
}


function addOptionCard(element, dataOptProperty) {
    const typeElement = dataOptProperty.type;
    const cardOOptions = element.querySelector('.cardO-options');

    let clonedTemplate

    if (typeElement === "button") {
        clonedTemplate = element.querySelector('.cardO-options-buttonTemplate').cloneNode(true);
        clonedTemplate.className = "cardO-options-buttonContent";
    }

    if (typeElement === "textarea") {
        clonedTemplate = element.querySelector('.cardO-options-textAreaTemplate').cloneNode(true);
        clonedTemplate.className = "cardO-options-textAreaContent";
        clonedTemplate.placeholder = dataOptProperty.placeholder || '';
    }


    if (!clonedTemplate) return;
    cardOOptions.appendChild(clonedTemplate);

    clonedTemplate.textContent = dataOptProperty.text || '';
    clonedTemplate.dataset.action = dataOptProperty.dataAction || '';

    connectData(clonedTemplate, element, dataOptProperty);

    clonedTemplate.style.display = 'inline';
    return clonedTemplate;
}





function editCardOverlay(element, data) {
    if (!element || !data) return;

    const cardOTitlebarTitle = element.querySelector('.cardO-titlebar-title');
    
    const title = element.querySelector('.cardO-title');
    const textContent = element.querySelector('.cardO-textContent');
    const textAreaContent = element.querySelector('.cardO-textAreaContent');
    const optionsContainer = element.querySelector('.cardO-options');

    cardOTitlebarTitle.textContent = data.titlebarTitle || '';

    title.textContent = data.title || '';
    textContent.textContent = data.content || '';

    textAreaContent.value = data.textAreaContent || '';
    if (data.hasTextAreaAndTextPlaceholder) {
        textAreaContent.placeholder = data.hasTextAreaAndTextPlaceholder || '';
        textAreaContent.style.display = 'inline';
    } else {
        textAreaContent.style.display = 'none';
    }

    element.style.display = 'flex';

    if (data.options) {
        Object.entries(data.options).forEach(([key, optData]) => {
            addOptionCard(element, optData);
        })
    }
}


export function startCardOVerlay(data) {
    if (!cardOverlay) return
    if (!cardOverlayJSON) return

    if (!cardOverlay || !cardOverlayJSON) return
    if (!cardOverlayJSON[data]) return


    const cardData = cardOverlayJSON[data];
    editCardOverlay(cardOverlay, cardData);
}

async function linkBtnToCardOverlay() {
    cardOverlay = await loadCardOverlay();

    const response = await fetch('/bin/json/cardOverlay.json');
    cardOverlayJSON = await response.json();

    const addCardBtns = document.querySelectorAll('.addCardEntry');

    addCardBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
            startCardOVerlay(btn.value);
        })

    })
}

linkBtnToCardOverlay();