// ============================================
// 🎨 Interactive Profile Card — Completed JS
// ============================================

// ── FEATURE 1: Update Name ──────────────────

// TODO 1: Select elements
const nameInput = document.querySelector("#name-input");
const updateBtn = document.querySelector("#update-btn");
const profileName = document.querySelector("#profile-name");
const avatar = document.querySelector("#avatar");
const statusBar = document.querySelector("#status");

// TODO 2: Add event listener for updating name
updateBtn.addEventListener("click", function () {
    const newName = nameInput.value;

    profileName.textContent = newName;
    avatar.textContent = newName[0] || "?";
    statusBar.textContent = `✅ Name updated to ${newName}!`;

    nameInput.value = "";
});

// ── FEATURE 2: Theme Toggle ─────────────────

// TODO 3: Select theme button + body
const themeBtn = document.querySelector("#theme-btn");
const body = document.querySelector("body");

// TODO 4: Add theme toggle listener
themeBtn.addEventListener("click", function () {
    body.classList.toggle("light-mode");

    if (body.classList.contains("light-mode")) {
        statusBar.textContent = "☀️ Light mode!";
    } else {
        statusBar.textContent = "🌙 Dark mode!";
    }
});

// ── FEATURE 3: Like Button ──────────────────

// TODO 5: Select like button + like count + create likes variable
const likeBtn = document.querySelector("#like-btn");
const likeCount = document.querySelector("#like-count");
let likes = 0;

// TODO 6: Add like button listener
likeBtn.addEventListener("click", function () {
    likes++;
    likeCount.textContent = likes;
    statusBar.textContent = `❤️ You have ${likes} like(s)!`;
});

// ── FEATURE 4: Reset Button ─────────────────

// TODO 7: Select reset button + add listener
const resetBtn = document.querySelector("#reset-btn");

resetBtn.addEventListener("click", function () {
    profileName.textContent = "Your Name";
    avatar.textContent = "?";
    likes = 0;
    likeCount.textContent = "0";
    statusBar.textContent = "🔄 Everything has been reset!";
});
