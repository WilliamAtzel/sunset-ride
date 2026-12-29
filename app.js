(() => {
  const TRANSLATIONS = {
    fr: {
      tagline: "Suivez-nous sur les réseaux sociaux",
      booking: "Booking & Contact · DM Instagram",
    },
    en: {
      tagline: "Follow us on social media",
      booking: "Booking & Contact · Instagram DM",
    },
  };

  const STORAGE_KEY = "sunset-ride-lang";

  function detectInitialLang() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "fr" || saved === "en") return saved;
    } catch (_) {
      // Ignore storage restrictions in private browsing
    }
    const browserLang = (navigator.language || "fr").toLowerCase();
    return browserLang.startsWith("fr") ? "fr" : "en";
  }

  function applyLang(lang, persist) {
    const dict = TRANSLATIONS[lang] || TRANSLATIONS.fr;
    document.documentElement.lang = lang;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) el.textContent = dict[key];
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.lang === lang));
    });

    if (persist) {
      try {
        localStorage.setItem(STORAGE_KEY, lang);
      } catch (_) {
        // Ignore storage errors
      }
    }
  }

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLang(btn.dataset.lang, true));
  });

  applyLang(detectInitialLang(), false);
})();
