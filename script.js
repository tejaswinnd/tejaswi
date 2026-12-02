
// ============================================================
// === EDIT ONLY INSIDE THE QUOTES "" BELOW ===
// Change the text between quotes to customize your portfolio.
// ============================================================

const MY_NAME = "Tejaswi NNd";

const MY_BRANCH = "BE cse data science";

const MY_BIO = "heavily interested in reading and coding ML and DSA enthusiast";

const THEME_COLOR = "#14b8a6";

const BACKGROUND_COLOR = "#090d16";

const CARD_COLOR = "#111827";

const SKILLS = [
    "HTML5",
    "CSS3",
    "JavaScript",
    "Git & GitHub",
    "VS Code",
    "REST APIs,MLops"
];

const HOBBIES = [
    "football",
    "♟️ Chess",
    "gaming",
    "🤖 Robotics & Tinkering",
    "🎵 Music"
];

const PROJECTS = [
    "Weather JSON Explorer | Fetched live weather data using JavaScript",
    "AI Study Buddy | Interactive prompt assistant powered by Groq API",
    "Personal Portfolio | Vibe-coded site hosted on GitHub Pages"
];

// Replace these with your actual profile links.

const GITHUB_URL = "https://github.com/";

const LINKEDIN_URL = "https://www.linkedin.com/";


// ============================================================
// DO NOT EDIT BELOW THIS LINE UNLESS YOU WANT TO MODIFY CODE.
// ============================================================


// APPLY COLORS

document.documentElement.style.setProperty(
    "--accent",
    THEME_COLOR
);

document.documentElement.style.setProperty(
    "--background",
    BACKGROUND_COLOR
);

document.documentElement.style.setProperty(
    "--card",
    CARD_COLOR
);


// DISPLAY PERSONAL INFORMATION

document.getElementById("nameText").textContent = MY_NAME;

document.getElementById("branchBadge").textContent = MY_BRANCH;

document.getElementById("bioText").textContent = MY_BIO;

document.getElementById("footerName").textContent = MY_NAME;

document.getElementById("currentYear").textContent =
    new Date().getFullYear();


// DISPLAY SKILLS

const skillsList = document.getElementById("skillsList");

SKILLS.forEach(function(skill) {

    const skillCard = document.createElement("span");

    skillCard.className = "skill-pill";

    skillCard.textContent = skill;

    skillsList.appendChild(skillCard);

});


// DISPLAY PROJECTS

const projectsGrid = document.getElementById("projectsGrid");

PROJECTS.forEach(function(project, index) {

    // Split the string using |

    const parts = project.split("|");

    const title = parts[0]
        ? parts[0].trim()
        : "Untitled project";

    const description = parts[1]
        ? parts[1].trim()
        : "";

    // Create project card

    const projectCard = document.createElement("article");

    projectCard.className = "project-card";

    // Project number

    const number = document.createElement("span");

    number.className = "project-number";

    number.textContent = String(index + 1).padStart(2, "0");

    // Project title

    const heading = document.createElement("h3");

    heading.textContent = title;

    // Project description

    const paragraph = document.createElement("p");

    paragraph.textContent = description;

    // Add everything to the card

    projectCard.append(number, heading, paragraph);

    projectsGrid.appendChild(projectCard);

});


// DISPLAY HOBBIES

const hobbiesGrid = document.getElementById("hobbiesGrid");

const hobbyInput = document.getElementById("hobbyInput");

const hobbyMessage = document.getElementById("hobbyMessage");


// Function to create a hobby card

function addHobbyCard(hobbyName) {

    const hobbyCard = document.createElement("div");

    hobbyCard.className = "hobby-card";

    hobbyCard.textContent = hobbyName;

    hobbiesGrid.appendChild(hobbyCard);

}


// Display existing hobbies

HOBBIES.forEach(function(hobby) {

    addHobbyCard(hobby);

});


// ADD NEW HOBBY

function addNewHobby() {

    const newHobby = hobbyInput.value.trim();

    // Check whether input is empty

    if (newHobby === "") {

        hobbyMessage.textContent = "Please type a hobby first.";

        hobbyInput.focus();

        return;

    }

    // Create new hobby card

    addHobbyCard(newHobby);

    // Clear input

    hobbyInput.value = "";

    hobbyMessage.textContent = "Added: " + newHobby;

    hobbyInput.focus();

}


// Button click event

document.getElementById("addHobbyButton")
    .addEventListener("click", addNewHobby);


// Allow Enter key to add hobby

hobbyInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {

        addNewHobby();

    }

});


// GITHUB AND LINKEDIN LINKS

document.getElementById("githubLink").href = GITHUB_URL;

document.getElementById("linkedinLink").href = LINKEDIN_URL;


// MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");

const navLinks = document.getElementById("navLinks");


// Open and close mobile menu

menuToggle.addEventListener("click", function() {

    const isOpen = navLinks.classList.toggle("open");

    menuToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
    );

});


// Close menu after clicking a navigation link

navLinks.querySelectorAll("a").forEach(function(link) {

    link.addEventListener("click", function() {

        navLinks.classList.remove("open");

        menuToggle.setAttribute("aria-expanded", "false");

    });

});
