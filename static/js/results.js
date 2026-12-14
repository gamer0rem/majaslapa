const resultsBox = document.getElementById('results');

function countQuestions(letter) {
    let count = 0;
    for (let i = 0; i < questions.length; i++) {
        if (questions[i].cat == letter) {
            count = count + 1;
        }
    }
    return count;
}

function getShare(letter, scores) {
    let count = countQuestions(letter);
    return (scores[letter] - count) / (count * 4);
}

function calculateMatch(profession, scores) {
    let weights = [3, 2, 1];
    let code = profession.riasec.toUpperCase();
    let got = 0;
    let max = 0;

    for (let i = 0; i < code.length; i++) {
        got = got + weights[i] * getShare(code[i], scores);
        max = max + weights[i];
    }
    return Math.round(got / max * 100);
}

// simulacija1
function startSimulation(id) {
    console.log("Simulācija: " + id);
    if (id == "grafiskais-dizainers") {
        window.location.pathname = "/simulacija1";
    }

}

function formatSalary([min, max]) {
    if (!min && !max) return '';
    const amount = min === max ? min : min + ' – ' + max;
    return amount + ' € ' + SALARY_NOTE;
}

function buildCardHtml(p) {
    const salary = formatSalary(p.salary);

    let code = p.riasec.toUpperCase();
    let letterBoxes = "";
    for (let i = 0; i < code.length; i++) {
        letterBoxes = letterBoxes + '<span class="ProfLetter">' + code[i] + '</span>';
    }

    let buttonAttributes = ' disabled title="Simulācija drīzumā"';
    if (p.simulation != "") {
        buttonAttributes = ' onclick="startSimulation(\'' + p.id + '\')"';
    }

    return '<article class="ProfCard">' +
        '<div class="ProfCardTop"><h3 class="ProfName">' + p.name + '</h3>' +
        '<span class="ProfMatch">' + p.percent + '%</span></div>' +
        '<div class="ProfCode">' + letterBoxes + '</div>' +
        (salary ? '<p class="ProfSalary">' + salary + '</p>' : '') +
        '<p class="ProfDesc">' + p.description + '</p>' +
        '<button class="ProfSimBtn" type="button"' + buttonAttributes + '>Sākt simulāciju</button>' +
        '</article>';
}

function showProfessions(scores) {

    for (let i = 0; i < professions.length; i++) {
        professions[i].percent = calculateMatch(professions[i], scores);
    }


    professions.sort(function (a, b) {
        return b.percent - a.percent;
    });

    let html = '<h2 class="ResultsTitle">Piemērotākās profesijas</h2>';

    html = html + '<div class="ScoresLine">';
    for (let i = 0; i < letters.length; i++) {
        let letter = letters[i];
        let maxScore = countQuestions(letter) * 5;
        html = html + '<span>' + letter + ' ' + categoryNames[letter] + ' ' + scores[letter] + '/' + maxScore + '</span>';
    }
    html = html + '</div>';

    const limit = 3;
    const topCards = professions.slice(0, limit).map(buildCardHtml).join('');
    resultsBox.innerHTML = html + '<div class="ProfGrid">' + topCards + '</div>';

    if (professions.length > limit) {
        const grid = resultsBox.querySelector('.ProfGrid');
        const more = document.createElement('button');
        more.type = 'button';
        more.className = 'ProfMoreBtn';
        more.textContent = 'Apskatīt vēl';
        more.addEventListener('click', function () {
            grid.insertAdjacentHTML('beforeend', professions.slice(limit).map(buildCardHtml).join(''));
            more.remove();
        });
        resultsBox.appendChild(more);
    }
    resultsBox.hidden = false;
}

function hideResults() {
    resultsBox.hidden = true;
    resultsBox.innerHTML = "";
}
