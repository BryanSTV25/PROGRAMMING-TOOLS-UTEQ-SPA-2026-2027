(() => {
  const root = document.documentElement;
  const themeToggle = document.querySelector("[data-theme-toggle]");
  const themeLabel = document.querySelector("[data-theme-label]");
  const printButton = document.querySelector("[data-print]");

  const readStoredTheme = () => {
    try {
      return window.localStorage.getItem("portfolio-theme");
    } catch {
      return null;
    }
  };

  const storeTheme = (theme) => {
    try {
      window.localStorage.setItem("portfolio-theme", theme);
    } catch {
      // Theme selection still works for the current page if storage is unavailable.
    }
  };

  const savedTheme = readStoredTheme();
  if (savedTheme === "light" || savedTheme === "dark") {
    root.dataset.theme = savedTheme;
  }

  const currentTheme = () => {
    if (root.dataset.theme) {
      return root.dataset.theme;
    }
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  };

  const updateThemeControl = () => {
    const darkMode = currentTheme() === "dark";
    themeToggle.setAttribute("aria-pressed", String(darkMode));
    if (root.lang === "en") {
      themeLabel.textContent = darkMode ? "Use light theme" : "Use dark theme";
    } else {
      themeLabel.textContent = darkMode ? "Usar tema claro" : "Usar tema oscuro";
    }
  };

  if (themeToggle && themeLabel) {
    themeToggle.hidden = false;
    updateThemeControl();
    themeToggle.addEventListener("click", () => {
      const nextTheme = currentTheme() === "dark" ? "light" : "dark";
      root.dataset.theme = nextTheme;
      storeTheme(nextTheme);
      updateThemeControl();
    });

    window.matchMedia("(prefers-color-scheme: dark)").addEventListener?.("change", () => {
      if (!root.dataset.theme) {
        updateThemeControl();
      }
    });
  }

  document.querySelectorAll("[data-email-link]").forEach((link) => {
    const address = `${link.dataset.user}@${link.dataset.domain}`;
    link.href = `mailto:${address}`;
    link.setAttribute("aria-label", address);
    const text = link.querySelector("[data-email-text]");
    if (text) {
      text.textContent = address;
    }
  });

  document.querySelectorAll("[data-phone-link]").forEach((link) => {
    const number = link.dataset.number;
    const dialNumber = link.dataset.dial;
    const action = root.lang === "en" ? "Call or write via WhatsApp" : "Llamar o escribir por WhatsApp";
    const accessibleLabel = `${action}: ${number}`;
    link.href = `tel:${dialNumber}`;
    link.setAttribute("aria-label", accessibleLabel);
    const text = link.querySelector("[data-phone-text]");
    if (text) {
      text.textContent = accessibleLabel;
    }
  });

  if (printButton) {
    printButton.hidden = false;
    printButton.addEventListener("click", () => window.print());
  }
})();
