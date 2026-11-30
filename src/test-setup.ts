// Node >= 25 ships its own (disabled-by-default) `localStorage` global, which
// shadows jsdom's implementation in the test environment. Put jsdom's back.
declare const jsdom: { window: Window } | undefined;

if (typeof jsdom !== "undefined") {
    for (const key of ["localStorage", "sessionStorage"] as const) {
        Object.defineProperty(globalThis, key, {
            configurable: true,
            get: () => jsdom.window[key],
        });
    }
}
