(() => {
  const switcher = document.getElementById("languageSwitch");
  let current = localStorage.getItem("dheaa-language") || "en";
  const applyLanguage = (lang) => {
    current = lang;
    document.documentElement.lang = lang;
    document.body.dir = lang === "ar" ? "rtl" : "ltr";
    document.querySelectorAll("[data-en][data-ar]").forEach((el) => {
      el.innerHTML = el.dataset[lang];
    });
    if (switcher) switcher.textContent = lang === "en" ? "العربية" : "English";
    localStorage.setItem("dheaa-language", lang);
  };
  if (switcher) switcher.addEventListener("click", () => applyLanguage(current === "en" ? "ar" : "en"));
  applyLanguage(current);

  document.querySelectorAll(".filter-chip").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".filter-chip").forEach((chip) => chip.classList.remove("active"));
      button.classList.add("active");
      const filter = button.dataset.filter;
      document.querySelectorAll(".project-card").forEach((card) => {
        card.classList.toggle("project-hidden", filter !== "all" && card.dataset.category !== filter);
      });
    });
  });
})();