let lang = 'en';

// Sözlər - object daxilinde iki dilde array olaraq yaziriq
const words = {
    en: [
        'APPLE', 'COMPUTER', 'PROGRAM', 'GAME', 'BOOK',
        'SCHOOL', 'FRIEND', 'LOVE', 'LIFE', 'BEAUTY',
        'NATURE', 'OCEAN', 'MOUNTAIN', 'FLOWER', 'SUNSHINE',
        'HAPPY', 'MUSIC', 'DREAM', 'PEACE', 'FREEDOM',
        'RAINBOW', 'MAGIC', 'ADVENTURE', 'COLORFUL', 'BRILLIANT'
    ],
    az: [
        'ALMA', 'KOMPYUTER', 'PROQRAM', 'OYUN', 'KITAB',
        'MƏKTƏB', 'DOSTLUQ', 'SEVGİ', 'HƏYAT', 'GÖZƏLLİK',
        'TƏBİİ', 'DƏNIZ', 'DAĞLAR', 'ÇIÇƏK', 'GÜNƏŞ',
        'XOŞBƏXT', 'MUSİQİ', 'YUXU', 'SÜLH', 'AZADLIQ',
        'GÖYQURŞAĞI', 'SEHR', 'MACƏRA', 'RƏNGARƏNGLİK', 'PARLAQ'
    ]
};

// Ekrandakı yazılari da eyni qaydada object daxilinde saxlayiriq
const text = {
    en: {
        title: 'Word Guessing Game',
        lives: 'Lives:',
        guessed: 'Guessed:',
        placeholder: 'Letter',
        guessBtn: 'Guess',
        newBtn: 'New Game',
        start: 'Enter a letter and start guessing!',
        correct: 'Excellent! Keep going!',
        wrong: 'Wrong! {lives} lives left.',
        already: 'You already tried this letter!',
        oneLetter: 'Please enter exactly one letter!',
        win: 'Congratulations! You found "{word}"!',
        lose: 'Game Over! The word was: "{word}"',
        newGame: 'New game started! Good luck!',
        noLetters: 'No letters yet'
    },
    az: {
        title: 'Söz Tapma Oyunu',
        lives: 'Həyatlar:',
        guessed: 'Cəhdlər:',
        placeholder: 'Hərf',
        guessBtn: 'Tap',
        newBtn: 'Yeni Oyun',
        start: 'Hərf daxil et və tapmağa başla!',
        correct: 'Əla! Davam et!',
        wrong: 'Yanlış! {lives} həyat qaldı.',
        already: 'Bu hərfi artıq sınamısan!',
        oneLetter: 'Xahiş edirik yalnız bir hərf daxil et!',
        win: 'Təbriklər! "{word}" sözünü tapdın!',
        lose: 'Oyun bitdi! Düzgün söz: "{word}"',
        newGame: 'Yeni oyun başladı! Uğurlar!',
        noLetters: 'Hələ hərf yoxdur'
    }
};


let currentWord = ''; // indi hansı sözü tapırıq
let display = []; // ekranda gördüyümüz (_ A _ E kimi)
let lives = 5; // neçə səhv etmək olar
let guessed = []; // hansı hərfləri yazıbsan artıq
let gameOver = false; // oyun bitmesi

// oyunun dilini dəyişmək üçün function

function switchLang(newLang) {
    lang = newLang;

    document.querySelector('.game').classList.add('loading');

    setTimeout(() => {

        document.getElementById('enBtn').classList.toggle('active', newLang === 'en');
        document.getElementById('azBtn').classList.toggle('active', newLang === 'az');

        updateTexts();

        newGame();


        document.querySelector('.game').classList.remove('loading');
    }, 300);
}

// saytdakı yazıları dəyişirik dile uygun
function updateTexts() {
    const t = text[lang];

    document.getElementById('title').textContent = t.title;
    document.getElementById('livesText').textContent = t.lives;
    document.getElementById('guessedText').textContent = t.guessed;
    document.getElementById('letter').placeholder = t.placeholder;
    document.getElementById('guessBtn').textContent = t.guessBtn;
    document.getElementById('newBtn').textContent = t.newBtn;

    updateLetters();
}

// yazdığımız hərfləri göstərək
function updateLetters() {
    const container = document.getElementById('letters');
    const t = text[lang];

    if (guessed.length === 0) {
        container.innerHTML = `<span class="no-letters">${t.noLetters}</span>`;
    } else {
        container.innerHTML = guessed.map(letter =>
            `<span class="letter">${letter}</span>`
        ).join('');
    }
}

// random söz secimi
function pickWord() {
    const wordList = words[lang];
    const randomIndex = Math.floor(Math.random() * wordList.length);
    currentWord = wordList[randomIndex];
    console.log('Kompyuter seçdi:', currentWord); 
}

// sözü _ _ _ şəklində göstər
function initDisplay() {
    display = [];
    for (let i = 0; i < currentWord.length; i++) {
        display.push('_');
    }
    updateDisplay();
}

// ekranda olan rəqəm və hərfləri yeniləyirik
function updateDisplay() {
    document.getElementById('word').textContent = display.join(' '); 
    document.getElementById('livesCount').textContent = lives; 
    document.getElementById('guessedCount').textContent = guessed.length;
    updateLetters();
}

// istifadəçiyə mesaj göstərək
function showMsg(key, type = '', params = {}) {
    let message = text[lang][key];

    // mətn içindəki {lives} kimi yerlərə rəqəm yaziriq
    for (let param in params) {
        message = message.replace(`{${param}}`, params[param]);
    }

    const msgDiv = document.getElementById('msg');
    msgDiv.textContent = message;
    msgDiv.className = `msg ${type}`;

}

//  hərf tapaq
function guess() {
    if (gameOver) return; // oyun bitibsə heç nə etməsin

    const input = document.getElementById('letter');
    const letter = input.value.toUpperCase().trim();

    
    if (!letter || letter.length !== 1 || !/[A-ZƏÇŞĞÜÖIİ]/.test(letter)) {
        showMsg('oneLetter');
        input.focus();
        return;
    }

    // bu hərfi əvvəl yazmısanmı
    if (guessed.includes(letter)) {
        showMsg('already');
        input.value = '';
        input.focus();
        return;
    }

    // bu hərfi yadda saxla ve göstər
    guessed.push(letter);

    // indi baxaq - sözün içində varmı bu hərf?
    if (currentWord.includes(letter)) {
        // var
        for (let i = 0; i < currentWord.length; i++) {
            if (currentWord[i] === letter) {
                display[i] = letter; // hərfi göstərsin
            }
        }
        showMsg('correct');

        // bütün sözü tapmısan?
        if (!display.includes('_')) {
            endGame(true); // qalib gəldik
        }
    } else {
        //bu hərf yoxdursa cehdler azalsin 
        lives--;
        showMsg('wrong', '', {
            lives: lives
        });

        // həyatın qurtardısa uduzdun
        if (lives === 0) {
            endGame(false); 
        }
    }

    updateDisplay();
    input.value = '';
    if (!gameOver) input.focus();
}

// oyunu bitirək
function endGame(won) {
    gameOver = true;

    if (won) {
        showMsg('win', 'win', {
            word: currentWord
        }); // qalib geldin
    } else {
        showMsg('lose', 'lose', {
            word: currentWord
        }); // uduzdun
        // uduzanda bütün sözü göstər ki nə idi
        for (let i = 0; i < currentWord.length; i++) {
            display[i] = currentWord[i];
        }
        updateDisplay();
    }

    document.getElementById('guessBtn').disabled = true;
    document.getElementById('letter').disabled = true;
    document.getElementById('newBtn').style.display = 'inline-block'; 
}

// başdan başla
function newGame() {
    
    currentWord = '';
    display = [];
    lives = 5;
    guessed = [];
    gameOver = false;

   
    document.getElementById('guessBtn').disabled = false;
    document.getElementById('letter').disabled = false;
    document.getElementById('newBtn').style.display = 'none';

    // yeni oyunu quraq
    pickWord(); // random yeni söz seçirik
    initDisplay(); // _ _ _ göstərir
    updateTexts(); // yazıları düzəldir
    showMsg('newGame'); // başladı mesajı

  
    setTimeout(() => document.getElementById('letter').focus(), 100);
}


// enter basanda təxmin et duymesi aktivlesir
document.getElementById('letter').addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        guess();
    }
});

// oyun yerinə klik edəndə klaviyatura hazır olsun
document.querySelector('.game').addEventListener('click', function () {
    if (!gameOver && !document.getElementById('letter').disabled) {
        document.getElementById('letter').focus();
    }
});

// sehife açılanda oyunu başlat
window.onload = function () {
    newGame();
};