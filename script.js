// Словник слів для гри
var words = [
    "ПРОЦЕСОР", "МОНІТОР", "КЛАВІАТУРА", "БРАУЗЕР", "АЛГОРИТМ",
    "ПРОТОКОЛ", "СЕРВЕР", "ДРАЙВЕР", "ТЕРМІНАЛ", "КОМПІЛЯТОР",
    "ІНТЕРФЕЙС", "МЕРЕЖА", "ПРОГРАМА", "МАСИВ", "ФУНКЦІЯ",
    "ДОКУМЕНТ", "УНІВЕРСИТЕТ", "АУДИТОРІЯ", "КОНСПЕКТ", "ЕКЗАМЕН"
];

// Етапи малювання шибениці (0 - 6 помилок)
var stages = [
    "  +----+\n  |    |\n  |\n  |\n  |\n  |\n=========",
    "  +----+\n  |    |\n  |    O\n  |\n  |\n  |\n=========",
    "  +----+\n  |    |\n  |    O\n  |    |\n  |\n  |\n=========",
    "  +----+\n  |    |\n  |    O\n  |   /|\n  |\n  |\n=========",
    "  +----+\n  |    |\n  |    O\n  |   /|\\\n  |\n  |\n=========",
    "  +----+\n  |    |\n  |    O\n  |   /|\\\n  |   /\n  |\n=========",
    "  +----+\n  |    |\n  |    O\n  |   /|\\\n  |   / \\\n  |\n========="
];

var alphabet = "АБВГҐДЕЄЖЗИІЇЙКЛМНОПРСТУФХЦЧШЩЬЮЯ";
var maxMistakes = 6;

var secretWord = "";
var prevWord = "";
var usedLetters = [];
var mistakes = 0;
var gameOver = false;
var letterButtons = {};

var gallowsEl = document.getElementById("gallows");
var wordEl = document.getElementById("word");
var mistakesEl = document.getElementById("mistakes");
var statusEl = document.getElementById("status");
var lettersEl = document.getElementById("letters");
var restartBtn = document.getElementById("restartBtn");

function getRandomInt(max) {
    return Math.floor(Math.random() * max);
}

function drawGallows(step) {
    gallowsEl.innerHTML = stages[step];
    if (step >= maxMistakes) {
        gallowsEl.className = "gallows lose";
    } else {
        gallowsEl.className = "gallows";
    }
}

function renderWord(showAll) {
    var html = "";
    for (var i = 0; i < secretWord.length; i++) {
        var ch = secretWord.charAt(i);
        if (usedLetters.includes(ch)) {
            html += '<span class="letter-cell">' + ch + "</span>";
        } else if (showAll) {
            html += '<span class="letter-cell missed">' + ch + "</span>";
        } else {
            html += '<span class="letter-cell"></span>';
        }
    }
    wordEl.innerHTML = html;
}

function createButtons() {
    lettersEl.innerHTML = "";
    letterButtons = {};

    for (var i = 0; i < alphabet.length; i++) {
        var ch = alphabet.charAt(i);
        var btn = document.createElement("button");
        btn.className = "letter-btn";
        btn.innerHTML = ch;
        btn.onclick = function () {
            checkLetter(this.innerHTML);
        };
        lettersEl.appendChild(btn);
        letterButtons[ch] = btn;
    }
}

function disableAllButtons() {
    for (var key in letterButtons) {
        letterButtons[key].disabled = true;
    }
}

function checkWin() {
    for (var i = 0; i < secretWord.length; i++) {
        if (!usedLetters.includes(secretWord.charAt(i))) {
            return false;
        }
    }
    return true;
}

function checkLetter(letter) {
    if (gameOver || usedLetters.includes(letter)) {
        return;
    }

    usedLetters.push(letter);
    var btn = letterButtons[letter];
    btn.disabled = true;

    if (secretWord.indexOf(letter) !== -1) {
        btn.className = "letter-btn correct";
        renderWord(false);

        if (checkWin()) {
            gameOver = true;
            disableAllButtons();
            statusEl.className = "status win";
            statusEl.innerHTML = "Перемога! Слово відгадано.";
        } else {
            statusEl.className = "status";
            statusEl.innerHTML = "Є така літера!";
        }
    } else {
        btn.className = "letter-btn wrong";
        mistakes++;
        mistakesEl.innerHTML = mistakes;
        drawGallows(mistakes);

        if (mistakes >= maxMistakes) {
            gameOver = true;
            disableAllButtons();
            renderWord(true);
            statusEl.className = "status lose";
            statusEl.innerHTML = "Ви програли. Загадане слово: " + secretWord;
        } else {
            statusEl.className = "status";
            statusEl.innerHTML = "Немає такої літери. Залишилось спроб: " + (maxMistakes - mistakes);
        }
    }
}

function startGame() {
    var nextWord = words[getRandomInt(words.length)];
    while (nextWord === prevWord && words.length > 1) {
        nextWord = words[getRandomInt(words.length)];
    }

    secretWord = nextWord;
    prevWord = nextWord;
    usedLetters = [];
    mistakes = 0;
    gameOver = false;

    mistakesEl.innerHTML = "0";
    statusEl.className = "status";
    statusEl.innerHTML = "Слово складається з " + secretWord.length + " літер.";

    createButtons();
    renderWord(false);
    drawGallows(0);
}

restartBtn.addEventListener("click", startGame);

// Введення літер з фізичної клавіатури
document.addEventListener("keydown", function (event) {
    var key = event.key.toUpperCase();
    if (alphabet.indexOf(key) !== -1) {
        checkLetter(key);
    }
});

startGame();