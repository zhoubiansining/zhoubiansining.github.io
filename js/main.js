(function () {
  const root = document.documentElement;
  const storageKey = "sz-lang";
  const filterKey = "sz-pub-filter";

  function applyLang(lang) {
    const dict = window.I18N[lang] || window.I18N.en;
    root.lang = lang === "zh" ? "zh-CN" : "en";
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key] != null) el.textContent = dict[key];
    });
    document.querySelector('[data-i18n="introPpt"]')?.setAttribute(
      "href",
      `files/research-introduction-${lang === "zh" ? "zh" : "en"}.pptx`
    );
    document.title =
      lang === "zh" ? "周卞思宁 · 清华大学" : "Sining Zhoubian · Tsinghua University";
    document.querySelectorAll(".lang-switch button").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.lang === lang));
    });
    localStorage.setItem(storageKey, lang);
  }

  function applyFilter(mode) {
    document.querySelectorAll(".pub").forEach((item) => {
      const isRep = item.dataset.rep === "true";
      item.hidden = mode === "rep" && !isRep;
    });
    document.querySelectorAll(".toggle button").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.filter === mode));
    });
    localStorage.setItem(filterKey, mode);
  }

  const savedLang = localStorage.getItem(storageKey);
  const startLang = savedLang === "zh" || savedLang === "en" ? savedLang : "en";
  applyLang(startLang);
  applyFilter(localStorage.getItem(filterKey) === "all" ? "all" : "rep");

  document.querySelector(".lang-switch")?.addEventListener("click", (event) => {
    const btn = event.target.closest("button[data-lang]");
    if (btn) applyLang(btn.dataset.lang);
  });

  document.querySelector(".toggle")?.addEventListener("click", (event) => {
    const btn = event.target.closest("button[data-filter]");
    if (btn) applyFilter(btn.dataset.filter);
  });

  document.querySelectorAll('a[href^="http"]').forEach((link) => {
    link.target = "_blank";
    link.rel = "noopener";
  });
})();
