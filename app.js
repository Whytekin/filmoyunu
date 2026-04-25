const movies = {
    easy: [
        { title: "matrix", emoji: "🕶️💊💻" },
        { title: "joker", emoji: "🤡🃏🔫" },
        { title: "batman", emoji: "🦇🦸‍♂️🌃" },
        { title: "avatar", emoji: "🔵👽🌳" },
        { title: "titanic", emoji: "🚢🧊💑" },
        { title: "shrek", emoji: "🟢👹🫏" },
        { title: "harry potter", emoji: "⚡🧙‍♂️🪄" },
        { title: "spiderman", emoji: "🕷️🕸️🦸‍♂️" },
        { title: "toy story", emoji: "🤠🚀🧸" },
        { title: "lion king", emoji: "🦁👑🌅" },
        { title: "star wars", emoji: "⚔️🌌🚀" },
        { title: "superman", emoji: "🦸‍♂️🔴🔵" },
        { title: "up", emoji: "🎈🏠👴" },
        { title: "jaws", emoji: "🦈🌊⛵" },
        { title: "et", emoji: "👽🚲🌕" },
        { title: "rocky", emoji: "🥊🏃‍♂️💪" },
        { title: "pinokyo", emoji: "🤥🪵🧚‍♀️" },
        { title: "tarzan", emoji: "🦍🌴🐒" },
        { title: "king kong", emoji: "🦍🏙️🚁" },
        { title: "rambo", emoji: "🪖🔫💪" }
    ],
    medium: [
        { title: "frozen", emoji: "❄️👸⛄" },
        { title: "iron man", emoji: "🤖🦸‍♂️💰" },
        { title: "home alone", emoji: "🏠😱👦" },
        { title: "karate kid", emoji: "🥋👦🌳" },
        { title: "terminator", emoji: "🤖🕶️🏍️" },
        { title: "jurassic park", emoji: "🦖🦕🏝️" },
        { title: "finding nemo", emoji: "🐠🔍🌊" },
        { title: "aladdin", emoji: "🧞‍♂️🕌🐒" },
        { title: "ghostbusters", emoji: "👻🚫🔫" },
        { title: "indiana jones", emoji: "🤠🪢🗿" },
        { title: "forrest gump", emoji: "🏃‍♂️🍫🏓" },
        { title: "the avengers", emoji: "🦸‍♂️🦸‍♀️🛡️" },
        { title: "black panther", emoji: "🐈‍⬛👑🙅🏿‍♂️" },
        { title: "gladiator", emoji: "⚔️🛡️🏟️" },
        { title: "fight club", emoji: "👊🧼🚫" },
        { title: "the mask", emoji: "🎭🟩🐶" },
        { title: "v for vendetta", emoji: "🎭🔪🎆" },
        { title: "madagascar", emoji: "🦁🦓🦒" },
        { title: "john wick", emoji: "🐶🔫🕴️" },
        { title: "deadpool", emoji: "⚔️🔴🤣" }
    ],
    hard: [
        { title: "lord of the rings", emoji: "🧝‍♂️💍🌋" },
        { title: "interstellar", emoji: "🚀🌌⏳" },
        { title: "back to the future", emoji: "🚗⚡🕰️" },
        { title: "inception", emoji: "🛌🌀🕴️" },
        { title: "the godfather", emoji: "🕴️🔫🐴" },
        { title: "pulp fiction", emoji: "🍔🔫🕺" },
        { title: "shawshank redemption", emoji: "⛓️🌧️🔨" },
        { title: "the shining", emoji: "🪓👯‍♀️🏨" },
        { title: "the dark knight", emoji: "🦇🤡🪙" },
        { title: "mad max", emoji: "🚗🔥🏜️" },
        { title: "blade runner", emoji: "🤖👁️🌧️" },
        { title: "the truman show", emoji: "📺👀⛵" },
        { title: "parasite", emoji: "🏠🍑🌧️" },
        { title: "whiplash", emoji: "🥁🩸😡" },
        { title: "donnie darko", emoji: "🐰✈️🕰️" },
        { title: "se7en", emoji: "📦🌧️🔪" },
        { title: "kill bill", emoji: "⚔️🩸👰" },
        { title: "a clockwork orange", emoji: "🥛👁️🎩" },
        { title: "silence of the lambs", emoji: "🦋🐑🤐" },
        { title: "the prestige", emoji: "🎩🕊️👯‍♂️" }
    ]
};

/* GAME STATE */
let score = 0;
let combo = 0;
let streak = 0;

let passes = 3;
let hints = 3;

let lock = false;
let currentDisplay = []; // ⭐ EKLENDİ: Kelime durumunu güvenli tutmak için

/* TIMER */
let gameTime = 60;
let gameTimer = null;

let timeLeft = 20;
let timer = null;

/* MODE SETTINGS */
let currentMode = "easy";
let initialTimer = {
    easy: 30,
    medium: 20,
    hard: 10
};

/* LEVEL SYSTEM */
function getLevel() {

    if (score < 50) return "🟢 Acemi";
    if (score < 120) return "🟡 Orta";
    return "🔴 Pro";
}


/* =========================
   DIFFICULTY
========================= */

function getRandomMovie() {
    let list = movies[currentMode];
    return list[Math.floor(Math.random() * list.length)];
}



/* =========================
   SOUND HELPER
========================= */

function playSound(id) {
    const sound = document.getElementById(id);
    if (sound) {
        sound.currentTime = 0;
        sound.play().catch(() => {});
    }
}

/* =========================
   UI CACHE
========================= */

const ui = (() => {

    const get = (id) => document.getElementById(id);
    const card = document.querySelector(".card");

    return {

        card,

        // 🎮 GAME ELEMENTS
        emoji: get("emoji"),
        word: get("wordDisplay"),
        result: get("result"),
        guess: get("guess"),

        // 📊 HUD
        progress: get("progress"),
        score: get("score"),
        combo: get("combo"),
        timer: get("timer"),
        level: get("level"),   // ⭐ EKLENDİ

        // 🎯 BUTTONS
        hintBtn: get("hintBtn"),
        passBtn: get("passBtn"),

        buttons: document.querySelectorAll(".btn")
    };

})();

/* =========================
   YOUTUBE BGM API
========================= */

let ytPlayer;
function onYouTubeIframeAPIReady() {
    ytPlayer = new YT.Player('ytplayer', {
        height: '0',
        width: '0',
        videoId: 'm3zvVGJrTP8', // Interstellar Main Theme
        playerVars: {
            'autoplay': 1,
            'loop': 1,
            'playlist': 'm3zvVGJrTP8',
            'controls': 0,
            'showinfo': 0,
            'modestbranding': 1
        },
        events: {
            'onReady': onPlayerReady
        }
    });
}

function onPlayerReady(event) {
    event.target.setVolume(30); // 30% volume
}

/* =========================
   VIRTUAL KEYBOARD
========================= */

const keys = [
    "q", "w", "e", "r", "t", "y", "u", "i", "o", "p", "ğ", "ü",
    "a", "s", "d", "f", "g", "h", "j", "k", "l", "ş", "i",
    "z", "x", "c", "v", "b", "n", "m", "ö", "ç",
    "⌫", "SPACE"
];

function initKeyboard() {
    const kb = document.getElementById("keyboard");
    if (!kb) return;
    kb.innerHTML = "";

    keys.forEach(key => {
        const btn = document.createElement("button");
        btn.classList.add("key");
        btn.innerText = key;

        if (key === "⌫" || key === "SPACE") {
            btn.classList.add("key-wide");
        }

        btn.addEventListener("click", () => handleKeyPress(key));
        kb.appendChild(btn);
    });
}

function handleKeyPress(key) {
    if (lock) return;

    if (key === "⌫") {
        ui.guess.value = ui.guess.value.slice(0, -1);
    } else if (key === "SPACE") {
        ui.guess.value += " ";
    } else {
        ui.guess.value += key;
    }
}

/* =========================
   ENTER EVENT
========================= */

document.getElementById("guess").addEventListener("keydown", (e) => {
    if (e.key === "Enter") submitAnswer();
});

/* =========================
   START GAME
========================= */

function startGame(mode) {
    currentMode = mode;
    
    // Play music when user clicks mode (bypass browser autoplay limits)
    if (ytPlayer && ytPlayer.playVideo) {
        ytPlayer.playVideo();
    }
    
    // Update level display based on mode
    const modeNames = {
        easy: "🟢 Kolay",
        medium: "🟡 Orta",
        hard: "🔴 Zor"
    };
    ui.level.innerText = modeNames[mode];

    // Hide selection, show game UI
    document.getElementById("modeSelection").style.display = "none";
    document.getElementById("gameCard").style.display = "block";
    document.getElementById("hud").style.display = "flex";
    document.getElementById("timer").style.display = "block";
    // document.getElementById("progress").style.display = "block"; // Only if you want to show it

    loadGame();
}

function loadGame() {

    let movieData = getRandomMovie();
    currentMovie = movieData.title; // ⭐ KRİTİK FIX
    const emojis = movieData.emoji;

    // 🎭 emoji göster
    ui.emoji.innerText = emojis;

    // 🔤 kelime göster (yeni güvenli sistem)
    currentDisplay = currentMovie.split("").map(char => char === " " ? " " : "_");
    updateWordDisplay();

    // 🧹 input temizle
    ui.guess.value = "";
    ui.result.innerText = "";

    // 📊 HUD
    updateHUD();

    // ⏱ timer
    startTimer();
}



/* =========================
   PASS FIX (TEK EKLENEN KRİTİK BÖLÜM)
========================= */

function passQuestion() {

    if (passes <= 0 || lock) return;

    playSound("passSound");

    passes--;

    combo = 0;
    streak = 0;

    // 🎯 UI feedback
    ui.result.innerText = "⏭ Pas geçildi!";
    ui.card.classList.add("flash-blue");

    // 🔄 button update
    ui.passBtn.innerText = `⏭ Pas (${passes})`;
    ui.passBtn.disabled = passes <= 0;

    // 📊 HUD güncelle (KRİTİK)
    updateHUD();

    setTimeout(() => {

        ui.card.classList.remove("flash-blue");

        // 🎮 yeni soru
        loadGame();

    }, 250);
}


/* =========================
   WORD RENDER SYSTEM
========================= */

function updateWordDisplay() {
    ui.word.innerText = currentDisplay.map(c => c === " " ? "   " : c).join(" ");
}

/* =========================
   ANSWER SYSTEM
========================= */

function submitAnswer() {

    if (lock) return;

    let user = ui.guess.value.toLowerCase().trim().replace(/ /g, "");
    let correct = currentMovie.toLowerCase().replace(/ /g, "");

    if (!user) return;

    if (user === correct) onCorrect();
    else onWrong();
}

/* =========================
   CORRECT
========================= */

function onCorrect() {

    if (lock) return;
    lock = true;

    playSound("correctSound");

    // 📈 skor sistemi
    combo++;
    streak++;
    score += 10;

    // 🔥 seri bonus
    if (streak % 3 === 0) {
        score += 5;
    }

    // 🎯 UI feedback
   ui.result.innerText = "✔ Doğru!";
ui.card.classList.add("flash-green");

// 📳 mobil titreşim
navigator.vibrate?.(80);

    // 💥 küçük shake hissi (game feel)
    ui.card.style.transform = "scale(1.03)";

    // 📊 HUD güncelle (KRİTİK)
    updateHUD();

    setTimeout(() => {

        ui.card.classList.remove("flash-green");

        // reset anim
        ui.card.style.transform = "scale(1)";

        lock = false;

        loadGame();

    }, 350);
}

/* =========================
   WRONG
========================= */

function onWrong(isTimeout = false) {

    if (isTimeout) {
        playSound("timeoutSound");
    } else {
        playSound("wrongSound");
    }

    combo = 0;

    streak++;

    ui.result.innerHTML = "❌ Yanlış!";
    ui.card.classList.add("flash-red");

    updateHUD();

    // 🔥 3 yanlış üst üste
    if (streak >= 3) {
        showThinkMessage();
        streak = 0;
    }

    setTimeout(() => {
        ui.card.classList.remove("flash-red");
    }, 300);
}

/* =========================
   NEXT QUESTION
========================= */
function nextQuestion() {

    // ♾️ artık oyun bitmez
    loadGame();
} 


/* =========================
   GAME OVER
========================= */

function gameOver() {

    clearInterval(timer);
    clearInterval(gameTimer); // ⏱ arena timer (varsa)

    // 🏆 en yüksek skor kontrol
    let bestScore = localStorage.getItem("bestScore") || 0;

    if (score > bestScore) {
        bestScore = score;
        localStorage.setItem("bestScore", bestScore);
    }

    ui.card.innerHTML = `
        <h2>⏱ Süre Bitti!</h2>
        <h3>🎯 Skor: ${score}</h3>
        <h3>🏆 Rekor: ${bestScore}</h3>
        <button onclick="location.reload()" class="btn green">🔄 Tekrar Oyna</button>
    `;
}

/* =========================
   HINT SYSTEM
========================= */

function useHint() {

    if (hints <= 0 || lock) return;

    let hidden = [];

    for (let i = 0; i < currentMovie.length; i++) {
        if (currentDisplay[i] === "_" && currentMovie[i] !== " ") {
            hidden.push(i);
        }
    }

    if (!hidden.length) return;

    let i = hidden[Math.floor(Math.random() * hidden.length)];

    currentDisplay[i] = currentMovie[i];

    updateWordDisplay();

    hints--;

    ui.hintBtn.innerText = `💡 Harf Aç (${hints})`;
    ui.hintBtn.disabled = hints <= 0;
}


function startTimer() {

    clearInterval(timer);

    timeLeft = initialTimer[currentMode];

    ui.timer.innerText = "⏱ " + timeLeft;
    ui.timer.style.color = "white";

    timer = setInterval(() => {

        timeLeft--;

        ui.timer.innerText = "⏱ " + timeLeft;

        // ⚠️ son 5 saniye uyarı
        if (timeLeft <= 5 && timeLeft > 0) {
            ui.timer.style.color = "red";
        }

        // ⏰ süre bitti
        if (timeLeft <= 0) {

            clearInterval(timer);

            combo = 0;
            streak = 0;

            ui.combo.innerText = "Combo: 0";

            ui.result.innerText = "⏰ Süre doldu!";
            ui.card.classList.add("flash-red");

            // ❌ yanlış say + feedback
            onWrong(true);

            setTimeout(() => {
                ui.card.classList.remove("flash-red");
                ui.timer.style.color = "white";
                ui.result.innerText = "";
            }, 400);

            // 🎮 yeni soru (AI sistem)
            loadGame();
        }

    }, 1000);
}
/* =========================
   HUD
========================= */

function updateHUD() {

    // 🔒 güvenlik kontrolü (crash engeller)
    if (!ui || !ui.score || !ui.combo) return;

    ui.score.innerText = "Puan: " + score;
    ui.combo.innerText = "Combo: " + combo;
}

function showThinkMessage() {

    let msg = document.createElement("div");

    msg.innerText = "🧠 DAHA İYİ DÜŞÜN";
    msg.classList.add("think-message");

    document.body.appendChild(msg);

    setTimeout(() => {
        msg.remove();
    }, 1200);
}

/* =========================
   SAFE INIT
========================= */

initKeyboard();

// Wait for user to select mode
// window.onload = () => {
//     loadGame();
// }; 