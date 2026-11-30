export type Theme = "light" | "dark";

export const STORAGE_KEY = "theme";

const isTheme = (value: unknown): value is Theme => value === "light" || value === "dark";

export const readStoredTheme = (): Theme | null => {
  try {
    const value = window.localStorage.getItem(STORAGE_KEY);
    return isTheme(value) ? value : null;
  } catch {
    return null;
  }
};

const storeTheme = (theme: Theme) => {
  try {
    window.localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // Storage may be unavailable (private mode, blocked site data). The toggle
    // still works for the current page view.
  }
};

/** The theme currently in effect: an explicit choice wins over the OS preference. */
export const currentTheme = (root: HTMLElement = document.documentElement): Theme => {
  const explicit = root.dataset["theme"];
  if (isTheme(explicit)) return explicit;
  return window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light";
};

export const applyTheme = (theme: Theme, root: HTMLElement = document.documentElement) => {
  root.dataset["theme"] = theme;
  storeTheme(theme);
};

export const toggleTheme = (root: HTMLElement = document.documentElement): Theme => {
  const next: Theme = currentTheme(root) === "dark" ? "light" : "dark";
  applyTheme(next, root);
  return next;
};

const syncLabel = (button: HTMLElement, root: HTMLElement) => {
  const next = currentTheme(root) === "dark" ? "light" : "dark";
  button.setAttribute("aria-label", `Switch to ${next} mode`);
};

/** Wire up every `[data-theme-toggle]` button in the document. */
export const initThemeToggles = (doc: Document = document) => {
  const root = doc.documentElement;

  for (const button of doc.querySelectorAll<HTMLElement>("[data-theme-toggle]")) {
    syncLabel(button, root);
    button.addEventListener("click", () => {
      toggleTheme(root);
      syncLabel(button, root);
    });
  }
};
