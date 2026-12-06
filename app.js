const button = document.querySelector("#language");
const preferred = localStorage.getItem("language") || (navigator.language.startsWith("de") ? "de" : "en");

function setLanguage(language) {
  document.documentElement.lang = language;
  document.querySelectorAll("[data-de][data-en]").forEach((element) => {
    element.textContent = element.dataset[language];
  });
  button.textContent = language === "de" ? "EN" : "DE";
  button.setAttribute("aria-label", language === "de" ? "Switch to English" : "Zu Deutsch wechseln");
  localStorage.setItem("language", language);
}

button.addEventListener("click", () => setLanguage(document.documentElement.lang === "de" ? "en" : "de"));
setLanguage(preferred);
document.querySelector("#year").textContent = new Date().getFullYear();

document.querySelectorAll("[data-repo]").forEach(async (element) => {
  try {
    const response = await fetch(`https://api.github.com/repos/ThomS263/${element.dataset.repo}/releases/latest`, {
      headers: {Accept: "application/vnd.github+json"}
    });
    if (!response.ok) return;
    const release = await response.json();
    const version = String(release.tag_name || "").replace(/^v/, "");
    if (!version) return;
    element.textContent = element.classList.contains("version") ? `Version ${version}` : version;
  } catch (_) {
    // The static fallback version remains visible when GitHub is unavailable.
  }
});
