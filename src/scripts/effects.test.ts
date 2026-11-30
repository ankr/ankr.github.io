import { formatClock, initClocks, initReveal, initSpotlight } from "./effects";

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

describe("formatClock", () => {
  it("formats 24h time in the given zone", () => {
    const date = new Date("2026-07-01T12:05:00Z");
    expect(formatClock(date, "Europe/Copenhagen")).toBe("14:05");
    expect(formatClock(date, "UTC")).toBe("12:05");
  });
});

describe("initClocks", () => {
  it("fills and updates clock elements", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-01-15T08:00:00Z"));
    document.body.innerHTML = `<span data-clock="Europe/Copenhagen">--:--</span>`;

    initClocks();
    const el = document.querySelector("[data-clock]")!;
    expect(el.textContent).toBe("09:00");

    vi.setSystemTime(new Date("2026-01-15T08:30:00Z"));
    vi.advanceTimersByTime(15_000);
    expect(el.textContent).toBe("09:30");
  });

  it("does nothing without clock elements", () => {
    document.body.innerHTML = "";
    const spy = vi.spyOn(window, "setInterval");
    initClocks();
    expect(spy).not.toHaveBeenCalled();
  });
});

describe("initReveal", () => {
  it("reveals elements as they intersect", () => {
    let callback: IntersectionObserverCallback = () => {};
    const unobserve = vi.fn();
    vi.stubGlobal(
      "IntersectionObserver",
      class {
        constructor(cb: IntersectionObserverCallback) {
          callback = cb;
        }
        observe() {}
        unobserve = unobserve;
      },
    );
    document.body.innerHTML = `<div data-reveal id="a"></div><div data-reveal id="b"></div>`;
    initReveal();

    const a = document.getElementById("a")!;
    const b = document.getElementById("b")!;
    callback(
      [
        { isIntersecting: true, target: a },
        { isIntersecting: false, target: b },
      ] as unknown as IntersectionObserverEntry[],
      {} as IntersectionObserver,
    );

    expect(a.classList.contains("is-in")).toBe(true);
    expect(b.classList.contains("is-in")).toBe(false);
    expect(unobserve).toHaveBeenCalledWith(a);
  });

  it("shows everything when IntersectionObserver is unsupported", () => {
    // jsdom has no IntersectionObserver by default
    Reflect.deleteProperty(window, "IntersectionObserver");
    document.body.innerHTML = `<div data-reveal></div>`;
    initReveal();
    expect(document.querySelector("[data-reveal]")!.classList.contains("is-in")).toBe(true);
  });
});

describe("initSpotlight", () => {
  it("sets pointer position relative to the card", () => {
    document.body.innerHTML = `<div data-spotlight></div>`;
    const card = document.querySelector<HTMLElement>("[data-spotlight]")!;
    vi.spyOn(card, "getBoundingClientRect").mockReturnValue({ left: 10, top: 20 } as DOMRect);

    initSpotlight();
    card.dispatchEvent(new MouseEvent("pointermove", { clientX: 110, clientY: 70 }));

    expect(card.style.getPropertyValue("--mx")).toBe("100px");
    expect(card.style.getPropertyValue("--my")).toBe("50px");
  });
});
