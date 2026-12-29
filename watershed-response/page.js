function setLanguage(lang) {
  document.documentElement.lang = lang;
  document.title = (lang === "es" ? "Evaluación física de una cuenca" : "Physical watershed assessment") + " | Alejandro Gamboa Ortiz";
  document.querySelectorAll("[data-en][data-es]").forEach((node) => {
    node.textContent = node.dataset[lang];
  });
  document.querySelectorAll("[data-alt-en][data-alt-es]").forEach((node) => {
    node.alt = node.dataset[lang === "es" ? "altEs" : "altEn"];
  });
  for (const key of ["en", "es"]) {
    document.getElementById(key).setAttribute("aria-pressed", String(key === lang));
  }
  for (const key of ["back", "return"]) {
    document.getElementById(key).href = "../index.html?lang=" + lang + "#projects";
  }
  if (location.protocol !== "file:") {
    const url = new URL(location.href);
    url.searchParams.set("lang", lang);
    history.replaceState(null, "", url);
  }
}
document.getElementById("en").addEventListener("click", () => setLanguage("en"));
document.getElementById("es").addEventListener("click", () => setLanguage("es"));
setLanguage(new URLSearchParams(location.search).get("lang") === "es" ? "es" : "en");
