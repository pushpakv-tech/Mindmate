
/* ================= PAGE NAVIGATION ================= */

function showPage(pageName) {

    const pages = document.querySelectorAll(".page");

    pages.forEach(function(page) {
        page.classList.remove("active");
    });

    const selectedPage = document.getElementById(pageName);

    if (selectedPage) {
        selectedPage.classList.add("active");
    }

    if (pageName === "history") {
        displayHistory();
    }

    if (pageName === "profile") {
        updateProfile();
    }

    window.scrollTo(0, 0);
}


/* ================= MOOD DATA ================= */

const moodAffirmations = {

    Happy: [
        "Your happiness is beautiful. Keep spreading your positive energy! 😊",
        "Enjoy this moment and appreciate the little things. 🌸",
        "Your smile can brighten someone's day. 💙"
    ],

    Okay: [
        "It is okay to simply be okay today. 🌷",
        "You don't have to be perfect. Just keep going. 💙",
        "Small steps are still progress. 🌱"
    ],

    Sad: [
        "It's okay to have difficult days. Be gentle with yourself. 💙",
        "This feeling will pass. Give yourself time and care. 🌸",
        "You are stronger than this moment. 🌈"
    ],

    Angry: [
        "Take a pause. Give yourself time to breathe. 🌿",
        "You can choose a calm response after taking a moment. 💙",
        "Breathe slowly and give yourself some space. 🌸"
    ],

    Anxious: [
        "Take one moment at a time. You don't have to solve everything now. 💙",
        "Breathe slowly. You are allowed to pause. 🌿",
        "Focus on what you can do right now. 🌸"
    ]

};


/* ================= SELECT MOOD ================= */

function selectMood(mood, emoji) {

    document.getElementById("moodMessage").innerHTML =
        emoji + " You selected <strong>" + mood + "</strong>";

    const messages = moodAffirmations[mood];

    const random = Math.floor(Math.random() * messages.length);

    document.getElementById("moodAffirmationText").innerText =
        messages[random];

    saveMood(mood, emoji);
}


/* ================= SAVE MOOD ================= */

function saveMood(mood, emoji) {

    let history =
        JSON.parse(localStorage.getItem("mindMateHistory")) || [];

    const entry = {

        mood: mood,
        emoji: emoji,
        date: new Date().toLocaleDateString(),
        time: new Date().toLocaleTimeString()

    };

    history.unshift(entry);

    localStorage.setItem(
        "mindMateHistory",
        JSON.stringify(history)
    );
}


/* ================= DISPLAY HISTORY ================= */

function displayHistory() {

    const historyList =
        document.getElementById("historyList");

    let history =
        JSON.parse(localStorage.getItem("mindMateHistory")) || [];

    historyList.innerHTML = "";

    if (history.length === 0) {

        historyList.innerHTML =
            "<p>No mood entries yet. Select a mood from Home 💙</p>";

        return;
    }

    history.forEach(function(entry) {

        const item = document.createElement("div");

        item.className = "history-item";

        item.innerHTML = `

            <span>
                ${entry.emoji}
                <strong>${entry.mood}</strong>
            </span>

            <span>
                ${entry.date} ${entry.time}
            </span>

        `;

        historyList.appendChild(item);

    });
}


/* ================= CLEAR HISTORY ================= */

function clearHistory() {

    const confirmDelete =
        confirm("Are you sure you want to clear mood history?");

    if (confirmDelete) {

        localStorage.removeItem("mindMateHistory");

        displayHistory();

    }
}


/* ================= GENERAL AFFIRMATIONS ================= */

const affirmations = [

    "You are capable of wonderful things. 🌸",
    "Small progress is still progress. 🌱",
    "Believe in yourself and keep moving forward. 💙",
    "You deserve peaceful moments. 🌿",
    "Your feelings are important. 💜",
    "Take life one step at a time. 🌈",
    "You are learning, growing and becoming stronger. ✨",
    "Be kind to yourself today. 🌷",
    "You can handle today one moment at a time. 💙",
    "There is always a reason to hope for better days. 🌻"

];


function newAffirmation() {

    const random =
        Math.floor(Math.random() * affirmations.length);

    document.getElementById("generalAffirmation").innerText =
        affirmations[random];
}


/* ================= LOGIN / SIGNUP ================= */

let isSignup = false;


function switchAuthMode() {

    isSignup = !isSignup;

    const nameInput = document.getElementById("nameInput");
    const title = document.getElementById("authTitle");
    const subtitle = document.getElementById("authSubtitle");
    const button = document.getElementById("authButton");
    const switchText = document.getElementById("switchText");

    if (isSignup) {

        nameInput.style.display = "block";

        title.innerText = "Create your MindMate Account";

        subtitle.innerText = "Sign up to continue";

        button.innerText = "Sign Up";

        switchText.innerHTML = `
            Already have an account?
            <button onclick="switchAuthMode()">Login</button>
        `;

    } else {

        nameInput.style.display = "none";

        title.innerText = "Welcome to MindMate";

        subtitle.innerText = "Login to continue";

        button.innerText = "Login";

        switchText.innerHTML = `
            Don't have an account?
            <button onclick="switchAuthMode()">Sign Up</button>
        `;

    }
}


/* ================= LOGIN / SIGNUP FUNCTION ================= */

function handleAuth() {

    const name =
        document.getElementById("nameInput").value.trim();

    const email =
        document.getElementById("emailInput").value.trim();

    const password =
        document.getElementById("passwordInput").value.trim();

    if (isSignup && name === "") {
        alert("Please enter your name.");
        return;
    }

    if (email === "") {
        alert("Please enter your email.");
        return;
    }

    if (password === "") {
        alert("Please enter your password.");
        return;
    }

    if (password.length < 6) {
        alert("Password must contain at least 6 characters.");
        return;
    }

    if (isSignup) {

        const users =
            JSON.parse(localStorage.getItem("mindMateUsers")) || [];

        const existingUser = users.find(function(user) {
            return user.email === email;
        });

        if (existingUser) {
            alert("An account with this email already exists.");
            return;
        }

        users.push({
            name: name,
            email: email,
            password: password
        });

        localStorage.setItem(
            "mindMateUsers",
            JSON.stringify(users)
        );

        localStorage.setItem("mindMateName", name);
        localStorage.setItem("mindMateEmail", email);
        localStorage.setItem("mindMateUser", "true");

        alert("Account created successfully! 🎉");

    } else {

        const users =
            JSON.parse(localStorage.getItem("mindMateUsers")) || [];

        const user = users.find(function(user) {
            return user.email === email &&
                   user.password === password;
        });

        if (!user) {
            alert("Invalid email or password.");
            return;
        }

        localStorage.setItem("mindMateUser", "true");
        localStorage.setItem("mindMateName", user.name);
        localStorage.setItem("mindMateEmail", user.email);

        alert("Login successful! 💙");

    }

    updateAuthButtons();
    updateProfile();
    showPage("home");
}


/* ================= SHOW / HIDE PASSWORD ================= */

function togglePassword() {

    const passwordInput =
        document.getElementById("passwordInput");

    const eyeButton =
        document.getElementById("eyeButton");

    if (passwordInput.type === "password") {

        passwordInput.type = "text";
        eyeButton.innerText = "🙈";

    } else {

        passwordInput.type = "password";
        eyeButton.innerText = "👁️";

    }
}


/* ================= GOOGLE LOGIN DEMO ================= */

function googleLogin() {

    alert("Real Google login requires Firebase Authentication.");

}


/* ================= LOGOUT ================= */

function logoutUser() {

    localStorage.removeItem("mindMateUser");
    localStorage.removeItem("mindMateName");
    localStorage.removeItem("mindMateEmail");

    updateAuthButtons();
    updateProfile();

    showPage("home");

    document.getElementById("logoutPopup")
        .classList.add("show");
}


function closeLogoutPopup() {

    document.getElementById("logoutPopup")
        .classList.remove("show");

}


/* ================= UPDATE AUTH BUTTONS ================= */

function updateAuthButtons() {

    const loggedIn =
        localStorage.getItem("mindMateUser") === "true";

    document.getElementById("loginNavBtn").style.display =
        loggedIn ? "none" : "block";

    document.getElementById("logoutNavBtn").style.display =
        loggedIn ? "block" : "none";

}


/* ================= PROFILE ================= */

function updateProfile() {

    const loggedIn =
        localStorage.getItem("mindMateUser") === "true";

    const name =
        localStorage.getItem("mindMateName");

    const email =
        localStorage.getItem("mindMateEmail");

    document.getElementById("profileName").innerText =
        loggedIn ? name : "Guest User";

    document.getElementById("profileEmail").innerText =
        loggedIn ? email : "Not logged in";

}


/* ================= COPING EXERCISES ================= */

let timerInterval;

let remainingSeconds = 120;


const exerciseData = {

    breathing: {
        emoji: "🌬️",
        title: "Breathing Exercise",
        description: "Sit comfortably. Slowly breathe in through your nose and gently breathe out. Continue at your own comfortable pace.",
        time: 120
    },

    mindful: {
        emoji: "🧘",
        title: "Mindful Moment",
        description: "Pause for a moment. Notice what you can see, hear and feel around you. Bring your attention gently to the present.",
        time: 120
    },

    music: {
        emoji: "🎵",
        title: "Music Break",
        description: "Take a short break and listen to a song you enjoy. Sit comfortably and focus on the music.",
        time: 120
    },

    nature: {
        emoji: "🌿",
        title: "Nature Break",
        description: "Look outside or at something natural nearby. Notice the colours, shapes and sounds around you.",
        time: 120
    }

};


/* ================= OPEN EXERCISE ================= */

function openBreak(type) {

    const exercise = exerciseData[type];

    clearInterval(timerInterval);

    remainingSeconds = exercise.time;

    document.getElementById("popupEmoji").innerText =
        exercise.emoji;

    document.getElementById("popupTitle").innerText =
        exercise.title;

    document.getElementById("popupDescription").innerText =
        exercise.description;

    updateTimerDisplay();

    document.getElementById("timerMessage").innerText =
        "Ready when you are 💙";

    document.getElementById("timerButton").innerText =
        "▶️ Start Timer";

    document.getElementById("exercisePopup")
        .classList.add("show");

}


/* ================= CLOSE EXERCISE ================= */

function closePopup() {

    clearInterval(timerInterval);

    document.getElementById("exercisePopup")
        .classList.remove("show");

}


/* ================= START TIMER ================= */

function startTimer() {

    clearInterval(timerInterval);

    remainingSeconds = 120;

    updateTimerDisplay();

    document.getElementById("timerButton").innerText =
        "⏸️ Timer Running...";

    document.getElementById("timerMessage").innerText =
        "Take your time and relax 🌿";

    timerInterval = setInterval(function() {

        remainingSeconds--;

        updateTimerDisplay();

        if (remainingSeconds <= 0) {

            clearInterval(timerInterval);

            document.getElementById("timerMessage").innerText =
                "Well done! You completed your break 🌸";

            document.getElementById("timerButton").innerText =
                "✓ Completed";

        }

    }, 1000);

}


/* ================= TIMER DISPLAY ================= */

function updateTimerDisplay() {

    const minutes = Math.floor(remainingSeconds / 60);

    const seconds = remainingSeconds % 60;

    const formattedMinutes =
        minutes.toString().padStart(2, "0");

    const formattedSeconds =
        seconds.toString().padStart(2, "0");

    document.getElementById("timer").innerText =
        formattedMinutes + ":" + formattedSeconds;

}


/* ================= DARK MODE ================= */

function toggleTheme() {

    document.body.classList.toggle("dark");

    const theme =
        document.body.classList.contains("dark") ? "dark" : "light";

    localStorage.setItem("mindMateTheme", theme);

}


/* ================= LOAD THEME ================= */

function loadTheme() {

    const theme = localStorage.getItem("mindMateTheme");

    if (theme === "dark") {
        document.body.classList.add("dark");
    }

}


/* ================= PAGE LOAD ================= */

document.addEventListener("DOMContentLoaded", function() {

    loadTheme();

    updateAuthButtons();

    updateProfile();

    displayHistory();

});
