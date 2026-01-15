var moon =
  '<svg width="24px" height="24px" stroke-width="1.5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" color="#000000"><path d="M12 18a6 6 0 100-12 6 6 0 000 12zM22 12h1M12 2V1M12 23v-1M20 20l-1-1M20 4l-1 1M4 20l1-1M4 4l1 1M1 12h1" stroke="#000000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path></svg>';
var sun =
  '<svg width="24px" height="24px" stroke-width="1.5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" color="#000000"><path d="M3 11.507a9.493 9.493 0 0018 4.219c-8.507 0-12.726-4.22-12.726-12.726A9.494 9.494 0 003 11.507z" stroke="#000000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path></svg>';

let theme = localStorage.getItem("theme");

// Default to dark mode
if (!theme) {
  theme = "dark";
  localStorage.setItem("theme", "dark");
}

// Set initial theme based on stored preference
if (theme === "dark") {
  document.documentElement.setAttribute("data-theme", "dark");
  document.getElementById("theme-toggle").innerHTML = sun;
} else {
  document.documentElement.setAttribute("data-theme", "light");
  document.getElementById("theme-toggle").innerHTML = moon;
}

function modeSwitcher() {
  let currentTheme = localStorage.getItem("theme");
  if (currentTheme === "dark") {
    document.documentElement.setAttribute("data-theme", "light");
    localStorage.setItem("theme", "light");
    document.getElementById("theme-toggle").innerHTML = moon;
  } else {
    document.documentElement.setAttribute("data-theme", "dark");
    localStorage.setItem("theme", "dark");
    document.getElementById("theme-toggle").innerHTML = sun;
  }
}
