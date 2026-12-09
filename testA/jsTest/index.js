function getRandomInt(min, max) {
  min = Math.ceil(min);
  max = Math.floor(max);
  return Math.floor(Math.random() * (max - min + 1)) + min;
}


const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/*UP IS GENERATED*/

const addHero = document.querySelector(".addHero")
const addHeroBtn = document.querySelector("#addHeroBtn")


const herolist = document.querySelector(".herolist")
const herolistTemplate = document.querySelector("#herolistTemplate")

const logsHolder = document.querySelector(".logs")
const logTemplate = document.querySelector("#logTemplate")

const startFightBtn = document.querySelector("#startFight")


let heroListArr = []

function addLog(str) {
    let newLog = logTemplate.cloneNode(true)
    newLog.textContent = str

    newLog.style.display = "block"

    logsHolder.appendChild(newLog)
}

function addHeroCard(name, health, minDmg, maxDmg) {
    let clonedHeroCard = herolistTemplate.cloneNode(true)

    clonedHeroCard.setAttribute("id", name + "-HeroCard")
    clonedHeroCard.querySelector(".HerolistName").textContent = name
    clonedHeroCard.querySelector(".herolistHealth").textContent = "HP: " + String(health)
    clonedHeroCard.querySelector(".herolistATAK").textContent = "ATAK: " + String(minDmg) + "-" + String(maxDmg)

    clonedHeroCard.style.display = "block"

    herolist.appendChild(clonedHeroCard)

    return clonedHeroCard
}


function updateHeroCard(name, health, minDmg, maxDmg) {
    let editHeroCard = document.querySelector("#"+String(name)+"-HeroCard")

    editHeroCard.setAttribute("id", name + "-HeroCard")
    editHeroCard.querySelector(".HerolistName").textContent = name
    editHeroCard.querySelector(".herolistHealth").textContent = "HP: " + String(health)
    editHeroCard.querySelector(".herolistATAK").textContent = "ATAK: " + String(minDmg) + "-" + String(maxDmg)

    return editHeroCard
}


function newHeroData() {
    let addHeroName = document.querySelector("#name").value
    let addHeroHealth = document.querySelector("#health").value
    let addHeroMinDmg = document.querySelector("#minDmg").value
    let addHeroMaxDmg = document.querySelector("#maxDmg").value

    return {
        name: addHeroName,
        health: addHeroHealth,
        minDmg: addHeroMinDmg,
        maxDmg: addHeroMaxDmg
    }
}


function updateHeroList() {
    let heroData = newHeroData()

    for (const hero of heroListArr) {
        if (hero.name === heroData.name) {
            return updateHeroCard(heroData.name, heroData.health, heroData.minDmg, heroData.maxDmg)
        }
    }
    heroListArr.push(heroData)
    return addHeroCard(heroData.name, heroData.health, heroData.minDmg, heroData.maxDmg)
}







async function startFight() {
    let player1Name = document.querySelector("#player1").value
    let player2Name = document.querySelector("#player2").value

    let player1
    let player2

    for (const hero of heroListArr) {
        if (player1Name == hero.name) {
            player1 = hero
        } else if (player2Name == hero.name) {
            player2 = hero
        }
    }

    if (!player1 ^ !player2) {
        return
    }


    let winner
    while (player1.health >= 0 && player2.health >= 0) {

        addLog(player1.name + " vs " + player2.name)
        addLog(player1.name + ": " + player1.health)
        addLog(player2.name + ": " + player2.health)
        
        /*await wait(1000)*/
        
        let whoAttacks = Math.random()
        
        let attacker
        let beingDamaged

        if (whoAttacks < 0.5) {
            attacker = player1
            beingDamaged = player2
        } else {
            attacker = player2
            beingDamaged = player1
        }

        let randomAttackDmg = getRandomInt(attacker.minDmg, attacker.maxDmg)

        beingDamaged.health = beingDamaged.health - randomAttackDmg

        if (beingDamaged.health < 0) {
            winner = attacker.name

            if (attacker.name == "Hero") {
                wins++
            }
        }
        
        addLog(attacker.name + "'s attacking " + beingDamaged.name)
        addLog(beingDamaged.name + " took " + String(randomAttackDmg) + " damage!")

        addLog("____________________________")
        logsHolder.scrollTop = logsHolder.scrollHeight


        await wait(500);
    }

    addLog("Winner: " + winner)
}









addHeroBtn.addEventListener("click", () => {
    updateHeroList()
})

startFightBtn.addEventListener("click", () => {
    startFight()
})




