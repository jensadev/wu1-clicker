/* clicker.js läses uppifrån och ned i fem delar:
 * 1. Element från html:en
 * 2. Spelets tillstånd (variablerna som ändras)
 * 3. Spelets data (uppgraderingar och achievements)
 * 4. Funktioner
 * 5. Start
 * Längre förklaringar och länkar finns i forklaring.md.
 */

/* 1. Element från html:en
 * Ändrar du ett id i html:en måste du ändra det här också.
 */
const gameButton = document.querySelector('#game-button');
const restartButton = document.querySelector('#restart-button');
const moneyTracker = document.querySelector('#money');
const mpcTracker = document.querySelector('#mpc'); // money per click
const mpsTracker = document.querySelector('#mps'); // money per second
const ownedList = document.querySelector('#owned-list');
const upgradeList = document.querySelector('#upgrade-list');
const msgbox = document.querySelector('#msgbox');
const audioAchievement = document.querySelector('#swoosh');

/* 2. Spelets tillstånd
 * let, eftersom värdena ändras medan spelet pågår.
 * Lägger du till en variabel här, nollställ den också i restartGame().
 */
let money = 0;
let moneyPerClick = 1;
let moneyPerSecond = 0;
let acquiredUpgrades = 0;
let numberOfClicks = 0;
let last = 0; // tidpunkten för senaste sekundens inkomst

/* 3. Spelets data
 * Byt namn, priser och texter till ditt eget tema här.
 * perSecond ger valuta varje sekund, perClick ger mer per klick.
 * owned räknar hur många spelaren har köpt.
 * done, one och many blir texten i listan: "Ringt en vän", "Ringt 3 vänner".
 * className läggs på <body> när uppgraderingen köps eller achievementen
 * klaras. Vad klassen gör bestäms i css/style.css, under "Färgerna".
 */
const currency = 'mod';

const upgrades = [
    {
        name: 'Sätt på musik',
        baseCost: 10,
        perSecond: 1,
        perClick: 0,
        owned: 0,
        className: 'har-musik',
        done: 'Lyssnat på',
        one: 'en låt',
        many: 'låtar',
    },
    {
        name: 'Gå ut i solen',
        baseCost: 50,
        perSecond: 0,
        perClick: 2,
        owned: 0,
        className: 'har-solsken',
        done: 'Varit ute i solen',
        one: 'en gång',
        many: 'gånger',
    },
    {
        name: 'Ta en promenad',
        baseCost: 100,
        perSecond: 10,
        perClick: 0,
        owned: 0,
        className: 'har-promenad',
        done: 'Tagit',
        one: 'en promenad',
        many: 'promenader',
    },
    {
        name: 'Ring en vän',
        baseCost: 1000,
        perSecond: 100,
        perClick: 0,
        owned: 0,
        className: 'har-vanner',
        done: 'Ringt',
        one: 'en vän',
        many: 'vänner',
    },
];

// requiredUpgrades eller requiredClicks är vad som krävs för att klara den
const achievements = [
    {
        description: 'Den första glädjen!',
        requiredUpgrades: 1,
        acquired: false,
    },
    {
        description: 'Världen får färg igen!',
        requiredUpgrades: 10,
        acquired: false,
        className: 'har-regnbage',
    },
    {
        description: 'Tio försök, fortsätt prova!',
        requiredClicks: 10,
        acquired: false,
    },
    {
        description: 'Tac-2 god!',
        requiredClicks: 10000,
        acquired: false,
    },
];

/* 4. Funktioner */

// Priset räknas fram ur hur många som är köpta: 50 % dyrare för varje köp.
function upgradeCost(upgrade) {
    return Math.ceil(upgrade.baseCost * 1.5 ** upgrade.owned);
}

// Skapar knappen för en uppgradering i butiken.
function createCard(upgrade) {
    const card = document.createElement('button');
    card.type = 'button';
    card.classList.add('card');

    const title = document.createElement('span');
    title.classList.add('title');
    if (upgrade.perSecond > 0) {
        title.textContent = `${upgrade.name}, +${upgrade.perSecond} per sekund`;
    } else {
        title.textContent = `${upgrade.name}, +${upgrade.perClick} per klick`;
    }

    const cost = document.createElement('span');
    cost.textContent = `Kostar ${upgradeCost(upgrade)} ${currency}`;

    card.addEventListener('click', () => {
        buy(upgrade);
        cost.textContent = `Kostar ${upgradeCost(upgrade)} ${currency}`;
    });

    card.appendChild(title);
    card.appendChild(cost);
    return card;
}

// Gör en uppgradering om spelaren har tillräckligt med mod.
function buy(upgrade) {
    const cost = upgradeCost(upgrade);
    if (money < cost) {
        message('Inte tillräckligt med mod än, prova lite till.', 'warning');
        return;
    }
    money -= cost;
    upgrade.owned += 1;
    acquiredUpgrades += 1;
    moneyPerSecond += upgrade.perSecond;
    moneyPerClick += upgrade.perClick;
    addColor(upgrade);
    renderOwned();
    message(`${upgrade.name}, bra gjort!`, 'success');
}

// Lägger på klassen som ger färg, om uppgraderingen eller achievementen har en.
// Samma idé som klassen active nedan, men på hela sidan.
function addColor(item) {
    if (item.className) {
        document.body.classList.add(item.className);
    }
}

// Tar bort klassen igen, används när spelet börjar om.
function removeColor(item) {
    if (item.className) {
        document.body.classList.remove(item.className);
    }
}

// Bygger butiken från upgrades-arrayen.
function renderShop() {
    upgradeList.replaceChildren();
    upgrades.forEach((upgrade) => {
        upgradeList.appendChild(createCard(upgrade));
    });
}

// Visar det spelaren har köpt i mittenspalten.
function renderOwned() {
    ownedList.replaceChildren();
    upgrades.forEach((upgrade) => {
        if (upgrade.owned > 0) {
            const li = document.createElement('li');
            // en eller flera? svenskan böjer ordet, så vi behöver två texter
            if (upgrade.owned === 1) {
                li.textContent = `${upgrade.done} ${upgrade.one}`;
            } else {
                li.textContent = `${upgrade.done} ${upgrade.owned} ${upgrade.many}`;
            }
            ownedList.appendChild(li);
        }
    });
    if (acquiredUpgrades === 0) {
        const li = document.createElement('li');
        li.textContent = 'Bara grått än så länge. Prova något!';
        ownedList.appendChild(li);
    }
}

// Skriver ut siffrorna på sidan.
function render() {
    moneyTracker.textContent = money;
    mpcTracker.textContent = moneyPerClick;
    mpsTracker.textContent = moneyPerSecond;
    // en klass kan slås av och på med JavaScript, här blinkar texten
    mpsTracker.classList.toggle('active', moneyPerSecond > 0);
}

// Kollar om spelaren har klarat någon achievement.
function checkAchievements() {
    achievements.forEach((achievement) => {
        if (achievement.acquired) {
            return;
        }
        const enoughUpgrades =
            achievement.requiredUpgrades &&
            acquiredUpgrades >= achievement.requiredUpgrades;
        const enoughClicks =
            achievement.requiredClicks &&
            numberOfClicks >= achievement.requiredClicks;
        if (enoughUpgrades || enoughClicks) {
            achievement.acquired = true;
            addColor(achievement);
            message(achievement.description, 'achievement');
        }
    });
}

/* Spelloopen. requestAnimationFrame kör step ungefär 60 gånger i sekunden.
 * Varje varv: ge inkomst om en sekund har gått, kolla achievements, skriv ut.
 * Sist ber step om att köras igen.
 */
function step(timestamp) {
    if (timestamp >= last + 1000) {
        money += moneyPerSecond;
        last = timestamp;
    }
    checkAchievements();
    render();
    window.requestAnimationFrame(step);
}

// Visar ett meddelande i duration millisekunder, 2000 om inget annat anges.
function message(text, type, duration = 2000) {
    const p = document.createElement('p');
    p.classList.add(type);
    p.textContent = text;
    msgbox.appendChild(p);
    if (type === 'achievement') {
        audioAchievement.play();
    }
    setTimeout(() => {
        p.remove();
    }, duration);
}

// Nollställer allt: tillståndet, uppgraderingarna, achievements och färgerna.
function restartGame() {
    if (!confirm('Vill du börja om från början?')) {
        return;
    }
    money = 0;
    moneyPerClick = 1;
    moneyPerSecond = 0;
    acquiredUpgrades = 0;
    numberOfClicks = 0;
    upgrades.forEach((upgrade) => {
        upgrade.owned = 0;
        removeColor(upgrade);
    });
    achievements.forEach((achievement) => {
        achievement.acquired = false;
        removeColor(achievement);
    });
    renderShop();
    renderOwned();
    message('Allt är grått igen, prova på nytt!', 'success');
}

/* 5. Start
 * Skriptet ligger sist i body, så alla element finns redan när det körs.
 */
gameButton.addEventListener('click', () => {
    money += moneyPerClick;
    numberOfClicks += 1;
});

restartButton.addEventListener('click', restartGame);

renderShop();
renderOwned();
window.requestAnimationFrame(step);
