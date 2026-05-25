// Load user data
function loadUserData() {
    let name = localStorage.getItem("signup_name");
    let email = localStorage.getItem("signup_email");
    let role = localStorage.getItem("signup_role");
    let img = localStorage.getItem("profile_image");

    document.getElementById("welcomeTitle").innerText = "Welcome, " + name;

    document.getElementById("pfName").innerText = name;
    document.getElementById("pfEmail").innerText = email;
    document.getElementById("pfRole").innerText = role;

    if (img) {
        document.getElementById("profilePic").src = img;
    }
}

loadUserData();

// Open profile
document.getElementById("profileQuick").onclick = () => {
    document.getElementById("profilePanel").style.right = "0";
};

// Close profile
document.getElementById("closeProfilePanel").onclick = () => {
    document.getElementById("profilePanel").style.right = "-400px";
};

// Logout
document.getElementById("logoutBtn").onclick = () => {
    window.location.href = "index.html";
};

// Upload profile image
const profileInput = document.getElementById("profileImageInput");
const profilePic = document.getElementById("profilePic");

profileInput.addEventListener("change", (event) => {
    let file = event.target.files[0];
    if (!file) return;

    let reader = new FileReader();

    reader.onload = function(e) {
        profilePic.src = e.target.result;
        localStorage.setItem("profile_image", e.target.result);
    }

    reader.readAsDataURL(file);
});
// Sections
const cards = document.querySelector(".cards");
const thought = document.querySelector(".heroThought");
const gallery = document.querySelector(".gallery");

const donateSection = document.getElementById("donateSection");
const historySection = document.getElementById("historySection");
const statsSection = document.getElementById("statsSection");
const settingsSection = document.getElementById("settingsSection");

// Hide all sections
function hideAll() {
    cards.style.display = "none";
    thought.style.display = "none";
    gallery.style.display = "none";

    donateSection.style.display = "none";
    historySection.style.display = "none";
    statsSection.style.display = "none";
    settingsSection.style.display = "none";
}

// Overview
document.getElementById("overviewBtn").onclick = () => {
    hideAll();

    cards.style.display = "grid";
    thought.style.display = "block";
    gallery.style.display = "grid";
};

// Donate
document.getElementById("donateBtn").onclick = () => {
    hideAll();
    donateSection.style.display = "block";
};

// History
document.getElementById("historyBtn").onclick = () => {
    hideAll();
    historySection.style.display = "block";
};

// Statistics
document.getElementById("statsBtn").onclick = () => {
    hideAll();
    statsSection.style.display = "block";
};

// Settings
document.getElementById("settingsBtn").onclick = () => {
    hideAll();
    settingsSection.style.display = "block";
};