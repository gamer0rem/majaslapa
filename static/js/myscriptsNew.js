const SiteNameBtn = document.getElementById('SiteNameId');
const StartTestBtn = document.getElementById('StartTest');
const textElement = document.getElementById('text');
const mainContainer = document.querySelector('.Main-container');
const testBar = document.getElementById('testBar');
const backBtn = document.getElementById('backBtn');
const progressBar = document.getElementById('progressBar');
const progressFill = document.getElementById('progressFill');
const answersBox = document.getElementById('answers');
const answerButtons = document.querySelectorAll('.AnswerBtn');
const menuItems = document.querySelectorAll('.Header_list_item');

const PREFIX = ">>> ";
const dataNotice = document.getElementById('dataNotice');
const factSource = document.getElementById("factSource");
const facts = [
    textElement.textContent.slice(PREFIX.length),
    "Kas ir svarīgi, izvēloties profesiju? 71 % aptaujāto jauniešu min iespēju labi nopelnīt, bet 55 % – interesi par izvēlēto jomu.",
    "Tikai 17 % aptaujāto jauniešu par karjeras iespējām ir runājuši ar savas skolas karjeras konsultantu.",
    "Kā mainīsies darbs un kādas prasmes būs vajadzīgas nākotnē? Tikai puse aptaujāto jauniešu uzskata, ka to saprot diezgan vai ļoti labi."
];
let factIndex = 0;
let factTimer;

function scheduleFact() {
    clearTimeout(factTimer);
    if (screen !== "home" || !catalog.hidden || phase !== "idle") return;
    factSource.hidden = false;
    factTimer = setTimeout(() => {
        factIndex = (factIndex + 1) % facts.length;
        startTyping(facts[factIndex]);
    }, 12000);
}


const questions = [
    { cat: "R", text: "Man patīk praktiski darboties, remontēt vai veidot lietas ar savām rokām." },
    { cat: "R", text: "Es labprāt izvēlētos darbu, kurā nepieciešams darboties ar instrumentiem vai iekārtām." },
    { cat: "R", text: "Man patīk strādāt ārā, dabā vai tur, kur nepieciešams fiziski darboties." },
    { cat: "R", text: "Es labprāt izvēlētos profesiju, kurā varu strādāt ar tehniku, mehānismiem vai materiāliem, nevis tikai ar informāciju." },
    { cat: "I", text: "Man patīk pētīt, analizēt informāciju un meklēt atbildes uz visdažādākajiem jautājumiem." },
    { cat: "I", text: "Mani aizrauj jaunu zināšanu apguve, eksperimentēšana un dažādu problēmu risināšana." },
    { cat: "I", text: "Man patīk meklēt likumsakarības, salīdzināt dažādus faktus un izdarīt secinājumus." },
    { cat: "A", text: "Man patīk zīmēt, rakstīt, fotografēt vai izpausties radoši." },
    { cat: "A", text: "Man ir svarīgi, lai darbā būtu iespēja brīvi izpaust savas idejas un radošumu." },
    { cat: "A", text: "Es labprāt iesaistītos projektos, kuros nepieciešams izdomāt oriģinālus risinājumus vai izveidot ko neparastu." },
    { cat: "A", text: "Es vēlētos strādāt vidē, kurā ikdienā ir daudzveidīgi uzdevumi un nav stingri noteiktas kārtības, kā viss jādara." },
    { cat: "S", text: "Es vēlētos darbu, kurā varu sadarboties ar cilvēkiem, palīdzēt viņiem attīstīties un veicināt viņu izaugsmi." },
    { cat: "S", text: "Man sagādā prieku palīdzēt citiem cilvēkiem, uzklausīt viņus un sniegt padomus." },
    { cat: "S", text: "Man patīk mācīt citus, dalīties ar savām zināšanām un palīdzēt apgūt jaunas prasmes." },
    { cat: "S", text: "Man sagādā gandarījumu atbalstīt cilvēkus grūtībās un palīdzēt viņiem rast risinājumus dažādām problēmām." },
    { cat: "E", text: "Man patīk uzņemties iniciatīvu, vadīt citus un pārliecināt cilvēkus par savām idejām." },
    { cat: "E", text: "Es labprāt uzņemtos atbildību par projektu un pieņemtu svarīgus lēmumus." },
    { cat: "E", text: "Man patīk iepazīties ar jauniem cilvēkiem, veidot kontaktus un sadarboties, lai sasniegtu kopīgus mērķus." },
    { cat: "E", text: "Man patīk uzņemties iniciatīvu, meklēt jaunas iespējas un pārvērst savas idejas konkrētos rezultātos." },
    { cat: "C", text: "Man patīk strādāt ar skaitļiem, dokumentiem un informāciju." },
    { cat: "C", text: "Man patīk plānot savu darbu, organizēt uzdevumus un pārliecināties, ka viss tiek paveikts precīzi un laikā." },
    { cat: "C", text: "Es dodu priekšroku skaidri noteiktiem darba uzdevumiem, instrukcijām un iepriekš izplānotam darba procesam." },
    { cat: "C", text: "Man patīk strādāt ar tabulām, datiem un dokumentiem, kur svarīga ir precizitāte." }
];

const questionsForTest = [
    { cat: "R", text: "Man patīk praktiski darboties, remontēt vai veidot lietas ar savām rokām." },
    { cat: "I", text: "Man patīk pētīt, analizēt informāciju un meklēt atbildes uz visdažādākajiem jautājumiem." },
    { cat: "A", text: "Man patīk zīmēt, rakstīt, fotografēt vai izpausties radoši." },
    { cat: "S", text: "Es vēlētos darbu, kurā varu sadarboties ar cilvēkiem, palīdzēt viņiem attīstīties un veicināt viņu izaugsmi." },
    { cat: "E", text: "Man patīk uzņemties iniciatīvu, vadīt citus un pārliecināt cilvēkus par savām idejām." },
    { cat: "C", text: "Man patīk strādāt ar skaitļiem, dokumentiem un informāciju." },

];
const testInfo = document.getElementById('testInfo');
progressBar.setAttribute('aria-valuemax', questions.length);
const letters = ["R", "I", "A", "S", "E", "C"];

const categoryNames = {
    R: "Realistic",
    I: "Investigative",
    A: "Artistic",
    S: "Social",
    E: "Enterprising",
    C: "Conventional"
};

let testRunning = false;
let screen = "home";    // home, about, question vai result
let questionNumber = 0;
let answers = [];
let canAnswer = false;
let userScores = {};

let shownText = textElement.innerText;
let targetText = "";
let charIndex = 0;
let phase = "idle";


const aboutText = "ProfSim palīdz iepazīt dažādas profesijas. Aizpildi karjeras testu, lai uzzinātu, kuras profesijas tev varētu būt piemērotas, vai izvēlies simulāciju katalogā un izmēģini kādu no profesijas ikdienas uzdevumiem.";

function showAbout() {
    if (testRunning || !catalog.hidden || screen === "about") return;
    dataNotice.open = false;
    screen = "about";
    startTyping(aboutText);
}

function startTyping(newText) {
    clearTimeout(factTimer);
    dataNotice.hidden = screen !== "about";
    factSource.hidden = screen !== "home";
    targetText = newText;
    charIndex = 0;
    phase = "erasing";
}

function tick() {
    if (phase == "erasing") {
        if (shownText.length > PREFIX.length) {
            let newLength = shownText.length - 3;
            if (newLength < PREFIX.length) {
                newLength = PREFIX.length;
            }
            shownText = shownText.slice(0, newLength);
            textElement.innerText = shownText;
        } else {
            phase = "typing";
        }
    } else if (phase == "typing") {
        if (charIndex < targetText.length) {

            shownText = shownText + targetText[charIndex];
            textElement.innerText = shownText;
            charIndex = charIndex + 1;
        } else {
            phase = "idle";
            typingFinished();
        }
    }
}

function typingFinished() {
    if (screen === "home") scheduleFact();
    if (screen == "question") {
        let previousAnswer = answers[questionNumber];
        if (previousAnswer != undefined) {
            answerButtons[previousAnswer - 1].classList.add('selected');
        }
        answersBox.classList.remove('is-hidden');
        canAnswer = true;
    }
    if (screen == "result") {
        showProfessions(userScores);
    }
}

setInterval(tick, 15);

function clearSelected() {
    for (let i = 0; i < answerButtons.length; i++) {
        answerButtons[i].classList.remove('selected');
    }
}

function updateProgress() {
    progressFill.style.width = (questionNumber / questions.length * 100) + "%";
    progressBar.setAttribute('aria-valuenow', questionNumber);
    backBtn.disabled = (questionNumber == 0);
}

// Показывает вопрос с номером questionNumber
function showQuestion() {
    testInfo.hidden = false;
    screen = "question";
    canAnswer = false;
    answersBox.hidden = false;
    answersBox.classList.add('is-hidden');
    clearSelected();
    hideResults();
    mainContainer.classList.remove('compact');
    updateProgress();
    startTyping(questions[questionNumber].text);
}

function showResult() {
    testInfo.hidden = true;
    screen = "result";
    canAnswer = false;
    answersBox.hidden = true;
    mainContainer.classList.add('compact');
    updateProgress();

    userScores = { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 };
    for (let i = 0; i < questions.length; i++) {
        let letter = questions[i].cat;
        userScores[letter] = userScores[letter] + answers[i];
    }

    // letter sorting
    let sortedLetters = letters.slice();
    sortedLetters.sort(function (a, b) {
        return userScores[b] - userScores[a];
    });

    // 3 MAIN letters
    let code = sortedLetters[0] + sortedLetters[1] + sortedLetters[2];
    startTyping("Tests pabeigts! Jūsu kods: " + code);
}

function centerSiteName() {
    for (const item of menuItems) {
        item.classList.add('disabled');
    }
    StartTestBtn.classList.add('disabled');
    SiteNameBtn.classList.add('centered');
}

function showMenuAgain() {
    for (let i = 0; i < menuItems.length; i++) {
        menuItems[i].classList.remove('disabled');
    }
    StartTestBtn.classList.remove('disabled');
}

const catalog = document.getElementById('catalog');
const homeContent = document.getElementById('homeContent');

function showCatalog() {
    dataNotice.hidden = true;
    clearTimeout(factTimer);
    centerSiteName();
    const grid = catalog.querySelector('.ProfGrid');
    grid.replaceChildren();
    for (const profession of professions) {
        if (profession.simulation !== 'yes') continue;

        const card = document.createElement('article');
        card.className = 'ProfCard';
        const title = document.createElement('h2');
        title.className = 'ProfName';
        title.textContent = profession.name;
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'ProfSimBtn';
        button.textContent = 'Sākt simulāciju';
        button.addEventListener('click', () => startSimulation(profession.id));
        card.append(title, button);
        grid.append(card);
    }
    homeContent.hidden = true;
    catalog.hidden = false;
}

function closeCatalog() {
    catalog.hidden = true;
    homeContent.hidden = false;
}

function startTest() {
    closeCatalog();
    centerSiteName();

    testRunning = true;
    questionNumber = 0;
    answers = [];
    testBar.classList.remove('is-hidden');
    showQuestion();
}

function answer(value) {
    if (canAnswer == false) {
        return;
    }
    canAnswer = false;
    answersBox.classList.add('is-hidden');

    answers[questionNumber] = value;
    questionNumber = questionNumber + 1;

    if (questionNumber < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
}

function goBack() {
    if (testRunning == false || questionNumber == 0) {
        return;
    }
    questionNumber = questionNumber - 1;
    showQuestion();
}

function exitTest() {
    if (screen === "about") {
        screen = "home";
        startTyping(facts[factIndex]);
    }
    if (!testRunning && catalog.hidden) return;
    SiteNameBtn.classList.remove('centered');
    setTimeout(showMenuAgain, 1000);
    closeCatalog();
    if (testRunning == false) {
        scheduleFact();
        return;
    }
    testInfo.hidden = true;
    testRunning = false;
    screen = "home";
    canAnswer = false;
    questionNumber = 0;
    answers = [];



    testBar.classList.add('is-hidden');
    answersBox.hidden = false;
    answersBox.classList.add('is-hidden');
    clearSelected();
    hideResults();
    mainContainer.classList.remove('compact');
    updateProgress();
    startTyping(facts[factIndex]);
}

scheduleFact();
