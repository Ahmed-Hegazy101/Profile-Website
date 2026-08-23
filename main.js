document.addEventListener("DOMContentLoaded", () => {
  // Mobile Menu Toggle
  const hamburger = document.getElementById("hamburger");
  const navMenu = document.getElementById("nav-menu");

  if (hamburger && navMenu) {
    hamburger.addEventListener("click", () => {
      navMenu.classList.toggle("active");
    });

    document.querySelectorAll(".nav-link").forEach((link) => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("active");
      });
    });
  }

  // Language Translation Logic (EN / AR)
  const langToggleBtn = document.getElementById("lang-toggle-floating");
  const langTextSpan = document.getElementById("lang-text");
  let currentLang = localStorage.getItem("portfolio_lang") || "en";

  function setLanguage(lang) {
    currentLang = lang;
    localStorage.setItem("portfolio_lang", lang);

    if (lang === "ar") {
      document.documentElement.setAttribute("dir", "rtl");
      document.documentElement.setAttribute("lang", "ar");
      if (langTextSpan) langTextSpan.textContent = "EN";
    } else {
      document.documentElement.setAttribute("dir", "ltr");
      document.documentElement.setAttribute("lang", "en");
      if (langTextSpan) langTextSpan.textContent = "AR";
    }

    // Translate elements with data-en and data-ar
    document.querySelectorAll("[data-en]").forEach((el) => {
      if (lang === "ar" && el.getAttribute("data-ar")) {
        el.innerHTML = el.getAttribute("data-ar");
      } else if (lang === "en" && el.getAttribute("data-en")) {
        el.innerHTML = el.getAttribute("data-en");
      }
    });

    // Translate placeholders
    document.querySelectorAll("[data-en-placeholder]").forEach((el) => {
      if (lang === "ar" && el.getAttribute("data-ar-placeholder")) {
        el.setAttribute("placeholder", el.getAttribute("data-ar-placeholder"));
      } else if (lang === "en" && el.getAttribute("data-en-placeholder")) {
        el.setAttribute("placeholder", el.getAttribute("data-en-placeholder"));
      }
    });
  }

  if (langToggleBtn) {
    langToggleBtn.addEventListener("click", () => {
      setLanguage(currentLang === "en" ? "ar" : "en");
    });
  }

  // Initialize language on load
  setLanguage(currentLang);

  // Theme Toggle Logic (Dark / Light Mode)
  const themeToggleBtn = document.getElementById("theme-toggle-floating");
  const themeIcon = document.getElementById("theme-icon");
  let currentTheme = localStorage.getItem("portfolio_theme") || "dark";

  function setTheme(theme) {
    currentTheme = theme;
    localStorage.setItem("portfolio_theme", theme);
    document.documentElement.setAttribute("data-theme", theme);

    if (theme === "light") {
      if (themeIcon) {
        themeIcon.className = "fa-solid fa-sun";
      }
    } else {
      if (themeIcon) {
        themeIcon.className = "fa-solid fa-moon";
      }
    }
  }

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", () => {
      setTheme(currentTheme === "dark" ? "light" : "dark");
    });
  }

  // Initialize theme on load
  setTheme(currentTheme);
});
