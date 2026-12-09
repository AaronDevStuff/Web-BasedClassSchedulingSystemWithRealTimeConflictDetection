import readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

const rl = readline.createInterface({ input, output });

const wait = (ms) => new Promise(resolve => setTimeout(resolve, ms));

function getRandomInt(min, max) {
  min = Math.ceil(min);
  max = Math.floor(max);
  return Math.floor(Math.random() * (max - min + 1)) + min;
}


/* above is generated code merely to help as it is not yet part of the learning proccess */



/* above is generated code merely to help as it is not yet part of the learning proccess */


export function hi(x) {
    return x**2
}


let boss = {
    name: "___X___",
    health: 100,
    damageMin: 5,
    damageMax: 25,
}


let protagonist = {
    name: "Hero",
    health: 50,
    damageMin: 3,
    damageMax: 50
}

let maxTrials = 10;
let trials = 0;

let wins = 0;

/* amount of  tries */
while (trials < maxTrials) {
    trials++

    let player1 = {name: protagonist.name, health:protagonist.health, damageMin:protagonist.damageMin, damageMax:protagonist.damageMax}
    let player2 = {name: boss.name, health:boss.health, damageMin:boss.damageMin, damageMax:boss.damageMax}


    /* fight sequence */
    let fightRounds = 0;
    let winner
    while (player1.health >= 0 && player2.health >= 0) {

        console.log(player1.name + " vs " + player2.name)
        console.log(player1.name + ": " + player1.health)
        console.log(player2.name + ": " + player2.health)
        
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

        let randomAttackDmg = getRandomInt(attacker.damageMin, attacker.damageMax)

        beingDamaged.health = beingDamaged.health - randomAttackDmg

        if (beingDamaged.health < 0) {
            winner = attacker.name

            if (attacker.name == "Hero") {
                wins++
            }
        }
        
        console.log(attacker.name + "'s attacking " + beingDamaged.name)
        console.log(beingDamaged.name + " took " + String(randomAttackDmg) + " damage!")

        console.log("____________________________")

        fightRounds++
    }

    console.log("winner " + winner + " has won trial " + String(trials))
}

console.log("wins" + String(wins))