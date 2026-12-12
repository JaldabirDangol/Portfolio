---
name: perf-check
description: Measure how smooth the portfolio's scrolling and animations are, find which section or interaction lags, and fix it. Use when the user says the site, an animation or scrolling feels laggy, janky, slow or choppy, asks to check or improve performance, or after adding animations, images or effects.
---

# Performance check

Measure first, then fix what the numbers point at. Never guess the cause from the code alone.

## 1. Measure

```bash
npm run build
npm run perf                        # desktop, normal CPU
npm run perf -- --cpu 4 --mobile    # mid-range phone: where lag usually shows
```

`scripts/perf-check.mjs` serves `dist/`, scrolls the whole page at trackpad speed in headless Chrome
(`/usr/bin/google-chrome`, or `CHROME_PATH`), then clicks every navbar link. It reports:

- **Per section** (About, Experience, Skills, Projects, Contact): average fps, p95 frame time,
  worst frame, slow frames (over 25 ms) and long tasks (main thread blocked over 50 ms).
- **Per navbar link**: how long the scroll took, slow frames, and direction reversals.
- **Totals**: load time, layout shift, JS heap, layout and style-recalc counts.

Other options: `--url <url>` to test a running server, `--runs <n>`, `--no-nav`, `--json`.

How to read it:

| Signal | Meaning |
|---|---|
| p95 over 34 ms, or more than 10% slow frames | visibly laggy |
| 3–10% slow frames | occasional jank |
| long tasks in one section | JavaScript blocking: React re-renders, image decoding, many observers |
| link scroll much longer than its configured duration | two smooth-scroll mechanisms stacked |
| reversals above 1 | two scroll animations fighting |
| high style-recalc count | animating layout properties, or `transition-all` on many elements |

Always compare against a baseline: run once before a change and once after, same flags.

## 2. Find the cause

Look in the lagging section's component for these, most common first:

1. **Animating paint or layout properties**: `boxShadow`, `width`, `height`, `top`, `filter`,
   `backgroundColor` in motion animations. Animate `transform` and `opacity` instead
   (`scale`, `x`, `y`, `scaleX` for bars).
2. **`backdrop-blur` on large or fixed elements**: re-blurs everything behind it on every
   scroll frame. Use a solid or semi-opaque background, or a small blur on a small element.
3. **Infinite animations** (`repeat: Infinity`, `animate-ping`, autoplay `setInterval`): they keep
   the GPU and React busy. Pause them when off screen (`useInView`) and when the tab is hidden.
4. **Large images**: decode cost on slide changes. Resize to the size shown (about 1200 px wide
   for cards) and use WebP; add `loading="lazy"` and `decoding="async"` below the fold.
5. **`transition-all`**: transitions every property, including layout. Name the properties
   (`transition-colors`, `transition-transform`).
6. **Smooth-scroll stacked twice**: CSS `scroll-behavior: smooth` plus a JS scroll library
   (react-scroll). Keep one.
7. **Many `whileInView` elements re-mounting** (keyed lists that re-mount on filter change).
   Animate the container, not each item, or use `layout` animations.

## 3. Fix and verify

- Change one thing at a time and re-run the same command; keep the fix only if the numbers improve.
- Keep `MotionConfig reducedMotion="user"` in `App.tsx`; infinite animations must also stop for
  reduced motion.
- Finish with `npx tsc -b && npm run build`, and report before/after numbers to the user.
