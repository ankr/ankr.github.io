export type Theme = "light" | "dark";

const STORAGE_KEY = "theme";

const readStoredTheme = (): Theme | null => {
    try {
        const value = window.localStorage.getItem(STORAGE_KEY);
        return value === "light" || value === "dark" ? value : null;
    } catch {
        return null;
    }
};

const storeTheme = (theme: Theme) => {
    try {
        window.localStorage.setItem(STORAGE_KEY, theme);
    } catch {
        // Storage can be unavailable (private mode, blocked cookies). The
        // toggle still works for the current page view.
    }
};

/** The theme currently in effect: explicit choice first, then OS preference. */
export const currentTheme = (root: HTMLElement = document.documentElement): Theme => {
    const explicit = root.dataset.theme;

    if (explicit === "light" || explicit === "dark") {
        return explicit;
    }

    return window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light";
};

export const applyTheme = (theme: Theme, root: HTMLElement = document.documentElement) => {
    root.dataset.theme = theme;
    storeTheme(theme);
};

export const toggleTheme = (root: HTMLElement = document.documentElement): Theme => {
    const next: Theme = currentTheme(root) === "dark" ? "light" : "dark";
    applyTheme(next, root);
    return next;
};

const syncToggleLabel = (button: HTMLElement) => {
    const next = currentTheme() === "dark" ? "light" : "dark";
    button.setAttribute("aria-label", `Switch to ${next} mode`);
};

export const init = (doc: Document = document) => {
    const stored = readStoredTheme();

    if (stored) {
        doc.documentElement.dataset.theme = stored;
    }

    for (const button of doc.querySelectorAll<HTMLElement>("[data-theme-toggle]")) {
        syncToggleLabel(button);
        button.addEventListener("click", () => {
            toggleTheme(doc.documentElement);
            syncToggleLabel(button);
        });
    }

    for (const el of doc.querySelectorAll("[data-year]")) {
        el.textContent = String(new Date().getFullYear());
    }
};

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => init());
} else {
    init();
}
