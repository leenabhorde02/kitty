
function showScreen(screenId) {
    document.querySelectorAll(".screen").forEach(screen => {
        screen.classList.remove("active");
    });

    document.getElementById(screenId).classList.add("active");
}

function startMission() {
    showScreen("mission");
}

function startStory() {
    showScreen("story");

    const kitty = document.getElementById("kitty");
    const meetButton = document.getElementById("meetButton");

    kitty.classList.remove("walking");
    meetButton.classList.add("hidden");

    document.getElementById("sparkles").style.display = "none";

    void kitty.offsetWidth;
    kitty.classList.add("walking");

    document.getElementById("storyText").textContent =
        "Someone special is walking towards her Batman... 🎀";

    setTimeout(() => {
        document.getElementById("sparkles").style.display = "block";

        document.getElementById("storyText").textContent =
            "Hiii my Batman! I've been waiting for you! 💗";

        meetButton.classList.remove("hidden");
    }, 3200);
}

function revealLove() {
    document.body.classList.add("pink-mode");
    showScreen("reveal");
}

function openLetter() {
    showScreen("letter");
}

function finalSurprise() {
    showScreen("final");
}
// FLOATING HEARTS AND KISSES

const loveEmojis = ["💗", "💕", "💖", "😘", "💋", "❤️", "🎀"];

function createFloatingLove() {
    const container = document.getElementById("loveEffects");
    const love = document.createElement("span");

    love.className = "floating-love";
    love.textContent =
        loveEmojis[Math.floor(Math.random() * loveEmojis.length)];

    love.style.left = Math.random() * 100 + "vw";
    love.style.fontSize = (20 + Math.random() * 25) + "px";
    love.style.animationDuration = (5 + Math.random() * 5) + "s";

    container.appendChild(love);

    setTimeout(() => love.remove(), 10000);
}

setInterval(createFloatingLove, 600);


// POPPING HEARTS

function createPoppingHeart() {
    const container = document.getElementById("loveEffects");
    const heart = document.createElement("span");

    heart.className = "pop-heart";
    heart.textContent = ["💗", "💖", "💋", "💕"][
        Math.floor(Math.random() * 4)
    ];

    heart.style.left = Math.random() * 95 + "vw";
    heart.style.top = Math.random() * 85 + "vh";

    container.appendChild(heart);

    setTimeout(() => heart.remove(), 1300);
}

setInterval(createPoppingHeart, 1800);