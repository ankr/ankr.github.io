import { applyTheme, currentTheme, init, toggleTheme } from "./main.js";

const mockPrefersDark = (dark: boolean) => {
    window.matchMedia = vi.fn().mockReturnValue({ matches: dark }) as unknown as typeof window.matchMedia;
};

describe("theme", () => {
    beforeEach(() => {
        delete document.documentElement.dataset.theme;
        window.localStorage.clear();
        mockPrefersDark(false);
    });

    afterEach(() => {
        vi.restoreAllMocks();
    });

    it("falls back to the OS preference when no theme is set", () => {
        expect(currentTheme()).toBe("light");
        mockPrefersDark(true);
        expect(currentTheme()).toBe("dark");
    });

    it("falls back to light when matchMedia is unavailable", () => {
        // @ts-expect-error simulate missing API
        window.matchMedia = undefined;
        expect(currentTheme()).toBe("light");
    });

    it("prefers an explicit theme over the OS preference", () => {
        mockPrefersDark(true);
        document.documentElement.dataset.theme = "light";
        expect(currentTheme()).toBe("light");
    });

    it("applies and persists a theme", () => {
        applyTheme("dark");
        expect(document.documentElement.dataset.theme).toBe("dark");
        expect(window.localStorage.getItem("theme")).toBe("dark");
    });

    it("toggles between light and dark", () => {
        expect(toggleTheme()).toBe("dark");
        expect(toggleTheme()).toBe("light");
    });

    it("keeps working when storage throws", () => {
        vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
            throw new Error("blocked");
        });
        expect(toggleTheme()).toBe("dark");
        expect(document.documentElement.dataset.theme).toBe("dark");
    });
});

describe("init", () => {
    beforeEach(() => {
        delete document.documentElement.dataset.theme;
        window.localStorage.clear();
        mockPrefersDark(false);
        document.body.innerHTML = `
            <button data-theme-toggle></button>
            <span data-year>1999</span>
        `;
    });

    afterEach(() => {
        vi.restoreAllMocks();
    });

    it("restores a stored theme", () => {
        window.localStorage.setItem("theme", "dark");
        init();
        expect(document.documentElement.dataset.theme).toBe("dark");
    });

    it("ignores invalid stored values", () => {
        window.localStorage.setItem("theme", "purple");
        init();
        expect(document.documentElement.dataset.theme).toBeUndefined();
    });

    it("ignores storage that throws on read", () => {
        vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
            throw new Error("blocked");
        });
        init();
        expect(document.documentElement.dataset.theme).toBeUndefined();
    });

    it("wires up the toggle button and its label", () => {
        init();
        const button = document.querySelector<HTMLButtonElement>("[data-theme-toggle]")!;
        expect(button.getAttribute("aria-label")).toBe("Switch to dark mode");

        button.click();
        expect(document.documentElement.dataset.theme).toBe("dark");
        expect(button.getAttribute("aria-label")).toBe("Switch to light mode");
    });

    it("writes the current year", () => {
        init();
        expect(document.querySelector("[data-year]")!.textContent).toBe(String(new Date().getFullYear()));
    });
});
