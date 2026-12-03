
const toggleButton = document.getElementById("themeToggle");

// Load saved theme
let savedTheme = localStorage.getItem("theme") || "light";

document.documentElement.setAttribute("data-theme", savedTheme);

updateButton();

// Change theme when button is clicked
toggleButton.addEventListener("click", function() {

    let currentTheme =
        document.documentElement.getAttribute("data-theme");

    let newTheme =
        currentTheme === "light" ? "dark" : "light";

    document.documentElement.setAttribute("data-theme", newTheme);

    localStorage.setItem("theme", newTheme);

    updateButton();
});

// Update button text
function updateButton() {

    let theme =
        document.documentElement.getAttribute("data-theme");

    if (theme === "dark") {
        toggleButton.innerHTML = "☀️ Light Mode";
        toggleButton.setAttribute("aria-label", "Switch to light mode");
        toggleButton.setAttribute("aria-pressed", "true");
    } else {
        toggleButton.innerHTML = "🌙 Dark Mode";
        toggleButton.setAttribute("aria-label", "Switch to dark mode");
        toggleButton.setAttribute("aria-pressed", "false");
    }
}
