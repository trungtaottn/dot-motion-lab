# Dither tool at dither.neato.fun: ideas to borrow

Date: 2026-12-10 · Status: **parked, to study together with the SME/Biz set**
([plan](../261208-0915-sme-biz-component-set/plan.md))

Source: <https://dither.neato.fun/> ("Made by @Shpigford"). I read its `app.js`
(about 22 KB, canvas 2D). I did not load an image or export a file. The page
shows no licence and I did not look for a repository: borrow the ideas, write our
own code.

## How it works

1. Cut the image or generated gradient into square cells; average the luminance
   of each cell (`0.299 R + 0.587 G + 0.114 B`).
2. Compare it with a threshold from a Bayer matrix (2, 4 or 8) or a pattern
   (halftone, lines, crosses, dots, grid, scales).
3. Pick one of 2–8 palette colours; each colour has an adjustable share of the
   tone range.
4. Draw the cell as a square, circle or diamond. The `Scaled` style sizes the
   shape by darkness instead, like halftone.

It exports SVG (shapes grouped by colour) or PNG.

## Against our library

`lib/` and the tastes use ordered dither (Bayer 4×4, lit or ground) in canvas
backgrounds, a cursor, a wipe and the taste signatures. I found no effect that
dithers a real photo; this was a search of the sources, not a check of every
effect on screen.

## Ideas, most useful first

1. **Photo to dither in the taste's colours.** A user's picture then belongs to
   the page. It may also help where pages show only abstract placeholders.
2. **Several tones with a share per colour**, taken from the taste tokens.
3. **Choice of cell shape and threshold pattern**, so each taste can differ while
   sharing one function.

SVG export and the editor interface are not needed for pages.

## One thing not to copy

It spreads the threshold by a fixed 0.5 (`brightness + (threshold - 0.5) * 0.5`).
With two equal colours, brightness below about 0.25 comes out solid dark and above
about 0.75 solid light. Recomputed with the 4×4 matrix: 20% brightness lights
0 of 16 cells, 80% lights all 16. A spread of `1 / (colours - 1)` keeps the
detail.

## Open

- Does this go in as a library effect, an image helper for pages, or both?
