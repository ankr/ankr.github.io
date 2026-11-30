// Node >= 25 ships a built-in `localStorage` global that shadows jsdom's in the
// test environment (and is unusable without --localstorage-file). Point the
// globals back at jsdom's implementation. No-op on older Node versions.
declare const jsdom: { window: Window } | undefined;

if (typeof jsdom !== "undefined") {
  for (const key of ["localStorage", "sessionStorage"] as const) {
    Object.defineProperty(globalThis, key, {
      configurable: true,
      get: () => jsdom.window[key],
    });
  }
}
