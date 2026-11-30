import { applyTheme, currentTheme, initThemeToggles, readStoredTheme, toggleTheme } from "./theme";

const prefersDark = (dark: boolean) => {
  window.matchMedia = vi
    .fn()
    .mockReturnValue({ matches: dark }) as unknown as typeof window.matchMedia;
};

beforeEach(() => {
  delete document.documentElement.dataset["theme"];
  window.localStorage.clear();
  prefersDark(false);
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe("currentTheme", () => {
  it("follows the OS preference when nothing is chosen", () => {
    expect(currentTheme()).toBe("light");
    prefersDark(true);
    expect(currentTheme()).toBe("dark");
  });

  it("falls back to light when matchMedia is unavailable", () => {
    // @ts-expect-error simulating an environment without matchMedia
    window.matchMedia = undefined;
    expect(currentTheme()).toBe("light");
  });

  it("prefers an explicit choice over the OS preference", () => {
    prefersDark(true);
    document.documentElement.dataset["theme"] = "light";
    expect(currentTheme()).toBe("light");
  });
});

describe("applyTheme / toggleTheme", () => {
  it("applies and persists a theme", () => {
    applyTheme("dark");
    expect(document.documentElement.dataset["theme"]).toBe("dark");
    expect(readStoredTheme()).toBe("dark");
  });

  it("toggles between light and dark", () => {
    expect(toggleTheme()).toBe("dark");
    expect(toggleTheme()).toBe("light");
  });

  it("still toggles when storage throws", () => {
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("blocked");
    });
    expect(toggleTheme()).toBe("dark");
  });
});

describe("readStoredTheme", () => {
  it("ignores unknown values", () => {
    window.localStorage.setItem("theme", "purple");
    expect(readStoredTheme()).toBeNull();
  });

  it("returns null when storage throws", () => {
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
      throw new Error("blocked");
    });
    expect(readStoredTheme()).toBeNull();
  });
});

describe("initThemeToggles", () => {
  it("labels the button and toggles on click", () => {
    document.body.innerHTML = `<button data-theme-toggle></button>`;
    initThemeToggles();

    const button = document.querySelector<HTMLButtonElement>("[data-theme-toggle]")!;
    expect(button.getAttribute("aria-label")).toBe("Switch to dark mode");

    button.click();
    expect(document.documentElement.dataset["theme"]).toBe("dark");
    expect(button.getAttribute("aria-label")).toBe("Switch to light mode");
  });
});
