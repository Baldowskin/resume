const root = document.documentElement;
const themeToggle = document.querySelector("[data-toggle-theme]");
const yearSpan = document.getElementById("year");

const THEME_KEY = "natalie-theme";

const setTheme = (mode) => {
  if (mode === "dark") {
    root.classList.add("dark");
  } else {
    root.classList.remove("dark");
  }
  localStorage.setItem(THEME_KEY, mode);
};

const initialTheme =
  localStorage.getItem(THEME_KEY) ||
  (window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light");
setTheme(initialTheme);

themeToggle?.addEventListener("click", () => {
  const next = root.classList.contains("dark") ? "light" : "dark";
  setTheme(next);
});

if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

