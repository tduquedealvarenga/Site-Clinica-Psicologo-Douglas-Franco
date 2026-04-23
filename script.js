const navToggle = document.querySelector("[data-nav-toggle]");
const nav = document.querySelector("[data-nav]");
const accessibilityToggle = document.querySelector("[data-accessibility-toggle]");
const accessibilityPanel = document.querySelector("[data-accessibility-panel]");
const accessibilityButtons = document.querySelectorAll("[data-accessibility-action]");
const skipLink = document.querySelector(".skip-link");
const mainContent = document.querySelector("#conteudo");

const accessibilityClasses = {
  "large-text": "a11y-large-text",
  spacing: "a11y-spacing",
  "reduce-motion": "a11y-reduce-motion",
  "reading-mode": "a11y-reading-mode",
};

const storageKey = "douglas-franco-accessibility";

function closeNav() {
  if (!navToggle || !nav) return;
  nav.classList.remove("is-open");
  navToggle.setAttribute("aria-expanded", "false");
  navToggle.setAttribute("aria-label", "Abrir menu");
}

if (navToggle && nav) {
  navToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      closeNav();
    });
  });
}

function readPreferences() {
  try {
    return JSON.parse(localStorage.getItem(storageKey)) || {};
  } catch {
    return {};
  }
}

function savePreferences(preferences) {
  try {
    localStorage.setItem(storageKey, JSON.stringify(preferences));
  } catch {
    // If storage is unavailable, the current page state still works.
  }
}

function updateAccessibilityButton(action, isActive) {
  const button = document.querySelector(`[data-accessibility-action="${action}"]`);
  if (button) {
    button.setAttribute("aria-pressed", String(isActive));
  }
}

function applyAccessibilityPreferences(preferences) {
  Object.entries(accessibilityClasses).forEach(([action, className]) => {
    const isActive = Boolean(preferences[action]);
    document.documentElement.classList.toggle(className, isActive);
    document.body.classList.toggle(className, isActive);
    updateAccessibilityButton(action, isActive);
  });
}

function closeAccessibilityPanel() {
  if (!accessibilityToggle || !accessibilityPanel) return;
  accessibilityPanel.hidden = true;
  accessibilityToggle.setAttribute("aria-expanded", "false");
  accessibilityToggle.setAttribute("aria-label", "Abrir opções de acessibilidade visual");
}

if (accessibilityToggle && accessibilityPanel) {
  accessibilityToggle.addEventListener("click", () => {
    const isOpen = accessibilityPanel.hidden;
    accessibilityPanel.hidden = !isOpen;
    accessibilityToggle.setAttribute("aria-expanded", String(isOpen));
    accessibilityToggle.setAttribute(
      "aria-label",
      isOpen ? "Fechar opções de acessibilidade visual" : "Abrir opções de acessibilidade visual",
    );
    if (isOpen) closeNav();
  });
}

if (accessibilityButtons.length) {
  const preferences = readPreferences();
  applyAccessibilityPreferences(preferences);

  accessibilityButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const action = button.dataset.accessibilityAction;
      const nextPreferences = readPreferences();
      nextPreferences[action] = !nextPreferences[action];
      savePreferences(nextPreferences);
      applyAccessibilityPreferences(nextPreferences);
    });
  });
}

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  closeNav();
  closeAccessibilityPanel();
});

document.addEventListener("click", (event) => {
  if (!accessibilityToggle || !accessibilityPanel || accessibilityPanel.hidden) return;
  const target = event.target;
  if (accessibilityPanel.contains(target) || accessibilityToggle.contains(target)) return;
  closeAccessibilityPanel();
});

if (skipLink && mainContent) {
  skipLink.addEventListener("click", () => {
    window.setTimeout(() => {
      mainContent.focus();
    }, 0);
  });
}
