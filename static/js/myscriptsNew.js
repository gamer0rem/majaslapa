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

const mainText = "Vai jūs zinājāt kā tikai 40% Latvijas vidējās izglītības jauniešu ir pārliecināti par savu nākotnes karjeru?";
const PREFIX = ">>> ";


const questions1 = [
    { cat: "R", text: "Man patīk praktiski darboties, remontēt vai veidot lietas ar savām rokām." },
    { cat: "R", text: "Es labprāt izvēlētos darbu, kurā nepieciešams darboties ar instrumentiem vai iekārtām" },
    { cat: "R", text: "Man patīk strādāt ārā, dabā vai tur, kur nepieciešams fiziski darboties." },
    { cat: "R", text: "Es labprāt izvēlētos profesiju, kurā varu strādāt ar tehniku, mehānismiem vai materiāliem, nevis tikai ar informāciju." },

    { cat: "I", text: "Man patīk pētīt, analizēt informāciju un meklēt atbildes uz visdažādākajiem jautājumiem." },
    { cat: "I", text: "Mani aizrauj jaunu zināšanu apguve, eksperimentēšana un dažādu problēmu risināšana." },
    { cat: "I", text: "Man patīk izprast, kā darbojas dažādas sistēmas, procesi un tehnoloģijas." },
    { cat: "I", text: "Man patīk meklēt likumsakarības, salīdzināt dažādus faktus un darīt secinājumus." },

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
const questions = [
    { cat: "E", text: "Man patīk uzņemties iniciatīvu, vadīt citus un pārliecināt cilvēkus par savām idejām." },
    { cat: "S", text: "Es vēlētos darbu, kurā varu sadarboties ar cilvēkiem, palīdzēt viņiem attīstīties un veicināt viņu izaugsmi." },
    { cat: "A", text: "Man patīk zīmēt, rakstīt, fotografēt vai izpausties radoši." },
    { cat: "I", text: "Man patīk pētīt, analizēt informāciju un meklēt atbildes uz visdažādākajiem jautājumiem." },
    { cat: "R", text: "Man patīk praktiski darboties, remontēt vai veidot lietas ar savām rokām." },
    { cat: "C", text: "Man patīk strādāt ar tabulām, datiem un dokumentiem, kur svarīga ir precizitāte." }
];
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
let screen = "home";    // home, question vai result
let questionNumber = 0;
let answers = [];
let canAnswer = false;
let userScores = {};

let shownText = textElement.innerText;
let targetText = "";
let charIndex = 0;
let phase = "idle";


function startTyping(newText) {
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

function showMenuAgain() {
    for (let i = 0; i < menuItems.length; i++) {
        menuItems[i].classList.remove('disabled');
    }
    StartTestBtn.classList.remove('disabled');
}

function startTest() {
    for (let i = 0; i < menuItems.length; i++) {
        menuItems[i].classList.add('disabled');
    }
    StartTestBtn.classList.add('disabled');
    SiteNameBtn.classList.add('centered');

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
    if (testRunning == false) {
        return;
    }
    testRunning = false;
    screen = "home";
    canAnswer = false;
    questionNumber = 0;
    answers = [];

    SiteNameBtn.classList.remove('centered');
    setTimeout(showMenuAgain, 1000);

    testBar.classList.add('is-hidden');
    answersBox.hidden = false;
    answersBox.classList.add('is-hidden');
    clearSelected();
    hideResults();
    mainContainer.classList.remove('compact');
    updateProgress();
    startTyping(mainText);
}
