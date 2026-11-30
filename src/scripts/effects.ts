/** Fade/slide elements marked `[data-reveal]` in as they scroll into view. */
export const initReveal = (doc: Document = document) => {
  const items = doc.querySelectorAll<HTMLElement>("[data-reveal]");

  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-in"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          observer.unobserve(entry.target);
        }
      }
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
  );

  items.forEach((el) => observer.observe(el));
};

/** Track the pointer inside `[data-spotlight]` cards for the glowing border. */
export const initSpotlight = (doc: Document = document) => {
  for (const el of doc.querySelectorAll<HTMLElement>("[data-spotlight]")) {
    el.addEventListener("pointermove", (event) => {
      const rect = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${event.clientX - rect.left}px`);
      el.style.setProperty("--my", `${event.clientY - rect.top}px`);
    });
  }
};

export const formatClock = (date: Date, timeZone: string) =>
  new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone,
  }).format(date);

/** Keep `[data-clock="<IANA zone>"]` elements showing the local time there. */
export const initClocks = (doc: Document = document) => {
  const clocks = [...doc.querySelectorAll<HTMLElement>("[data-clock]")];
  if (clocks.length === 0) return;

  const tick = () => {
    const now = new Date();
    for (const el of clocks) {
      el.textContent = formatClock(now, el.dataset["clock"]!);
    }
  };

  tick();
  window.setInterval(tick, 15_000);
};
