(function () {
  const root = document.documentElement;
  const toggleBtn = document.getElementById("theme-toggle");
  const themeIcon = toggleBtn ? toggleBtn.querySelector(".theme-icon") : null;
  const menuToggle = document.querySelector(".menu-toggle");
  const navLinks = document.getElementById("nav-links");
  const yearEl = document.getElementById("year");

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    if (themeIcon) {
      themeIcon.textContent = theme === "dark" ? "☀️" : "🌙";
    }
    try {
      localStorage.setItem("portfolio-theme", theme);
    } catch (_) {
      // Ignore storage errors in restricted contexts
    }
  }

  // Initialize theme
  let savedTheme = "dark";
  try {
    savedTheme = localStorage.getItem("portfolio-theme") || "dark";
  } catch (_) {
    savedTheme = "dark";
  }
  applyTheme(savedTheme);

  if (toggleBtn) {
    toggleBtn.addEventListener("click", function () {
      const current = root.getAttribute("data-theme") === "light" ? "light" : "dark";
      applyTheme(current === "dark" ? "light" : "dark");
    });
  }

  // Mobile menu toggle
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", function () {
      const isOpen = navLinks.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Dynamic footer year
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
