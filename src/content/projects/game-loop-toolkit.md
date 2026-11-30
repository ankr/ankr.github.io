---
title: A tiny game-loop toolkit
kind: npm packages
order: 3
featured: true
summary: Immutable vectors, a pausable game clock and tweening for canvas games.
tags: [TypeScript, Canvas, npm]
links:
  - label: "@ankr/vector on npm"
    href: https://www.npmjs.com/package/@ankr/vector
  - label: "@ankr/timer on npm"
    href: https://www.npmjs.com/package/@ankr/timer
snippet:
  lang: ts
  file: game.ts
  code: |
    const timer = new Timer();
    const manager = new Manager(timer);

    new Tween(manager)
      .from(ball)
      .to({ x: 500, y: 500 })
      .duration(2000)
      .easing(Easings.Bounce.Out)
      .start();

    const loop = () => {
      requestAnimationFrame(loop);
      timer.tick();
      manager.update();
    };
---

Three small, typed building blocks I reach for in nearly every canvas game or
animation:

- [**@ankr/vector**](https://github.com/ankr/vector.js): an immutable 2D vector class.
- [**@ankr/timer**](https://github.com/ankr/timer.js): a game clock with pause/resume and delta time.
- [**annie.js**](https://github.com/ankr/annie.js): tweening with easings, driven by the timer.
