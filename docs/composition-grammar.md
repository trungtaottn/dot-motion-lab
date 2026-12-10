# Composition grammar

Composition rules that **do not depend on taste**. Colour, type, radius and spacing come from the taste profile in use ([taste-profiles.md](taste-profiles.md)). The agent picks and combines library items itself; there is no fixed recipe.

There are two kinds of rule: **hard rules** are never broken, **soft rules** may be broken if declared. The rules only keep a page from failing. To make a page memorable, do the next section first.

## Making the page memorable

1. **Build the profile's signature first.** Take the scene in `signature.js` and swap its inside for this page's content (real numbers, real code, real product). It is the effect of the first screen.
2. **Use at least 2 moves** from the profile's "Layout" section. Do not fall back to text-left image-right and three equal cards.
3. **Copy components** from `base.css` and `kit.css`; do not invent new buttons and cards.
4. **Repeat the motif** in a second role, smaller and quieter than the signature.
5. **Fill the frame.** Shoot each screen at 1440 as a viewer scrolls, then check: every screen has content in both halves; no column holds only a small label (the label goes with its heading, the content takes the other column); leads use `--fs-lead`, key numbers use `--fs-display`; each step of a scroll scene is at most 60vh tall. Lint cannot measure this.
6. **An offset must explain itself.** Peer blocks are equal and aligned. Stagger, rotate or crop only when the viewer sees why at once (height follows a value, a messy pile that says "too much"); otherwise it reads as a bug.

## Hard rules

A violation is an error and must be fixed. Images and exhibited artwork (content, not interface) are exempt from the colour rules.

| Code | Rule |
|---|---|
| `no-stripe` | No colour bar or thick one-sided border before or on top of a component, card, heading or quote. |
| `radius` | Radius is only `0`, `--radius-control`, `--radius`, or `50%` for real dots and circles. |
| `accent` | At most 1 accent colour, `--accent`. Every other interface colour comes from profile tokens. |
| `gradient` | No gradients unless the profile says `gradient: true`. Even then: no purple, no multicolour. |
| `glow` | No glow as a click affordance or as emphasis. |
| `min-text` | All visible DOM text is 14px or more. |
| `contrast` | Text reaches 4.5:1 against what is directly behind it; 3:1 from 24px up. Effects behind text must not drop it below that. |
| `overflow` | No horizontal overflow at 375, 768, 1024, 1440. |
| `console` | No console errors. |
| `reduced-motion` | Under `prefers-reduced-motion` nothing moves by itself and all content shows its final state. |
| `no-js` | Text content stays readable when effects do not run. |
| `perf` | Animate only `transform` and `opacity` (canvas draws inside canvas); colour and border changes on small hovered components are fine; loops stop off-screen; DPR at most 2; no animated `blur` or large `backdrop-filter`. |
| `feedback` | Hover and press feedback within 200ms. |
| `a11y` | Icon-only buttons have `aria-label`; `:focus-visible` exists; paste is never blocked. |
| `placeholder` | No `[placeholder]` or lorem ipsum left in text, labels or the page title, and no made-up `example.com` link or form address. |
| `action` | The reader can do what the brief's `Action:` line says (below). Checked when lint gets `--brief`. |

Do by default, not enforced by lint: `100dvh` instead of `100vh`; `text-wrap: balance` for headings and `pretty` for paragraphs; `tabular-nums` for figures; an empty state offers exactly one next action; never invent numbers or testimonials.

The brief states the one thing the reader should do, on its own line:

| Line | The page needs |
|---|---|
| `Action: form` | A form with a field and a submit button. With no address to send to, it says it is not connected. |
| `Action: link <address>` | A visible link to that address. |
| `Action: command` | The command shown as code. |
| `Action: none because <reason>` | Nothing; the reader is only asked to read. |

## Soft rules

Each has a normal budget and a **ceiling** that applies when broken.

| Code | Normal | Ceiling when broken |
|---|---|---|
| `motif` | 1 signature motif family per page, repeated in at least 2 roles (e.g. hero and transition). | 2 families |
| `effects-per-screen` | At most 1 effect per screen (1 viewport). | 2 per screen |
| `effects-per-page` | At most 6 different effect items per page. | 12 |
| `motion` | Each section has 1 main motion. | 2 |
| `rhythm` | No more than 2 sections in a row with the same layout. | 4 sections |
| `grid` | Every block sits on the 12-column grid. | 2 off-grid blocks per page |
| `type-scale` | Only the profile's 6 `--fs-*` sizes. | 2 extra sizes |

An **effect** is a canvas or WebGL item, or motion that runs by itself or follows scroll. Hover, focus, press and a one-time reveal styled the same across the page do not count.

**Motif families**: halftone, dither, dot-grid, pixel, point-cloud, stipple. The list is open and follows the `motif` tag of library items.

A profile may change the normal budget of `effects-per-screen` and `effects-per-page` with a line such as `effects-per-screen: 2` in the front matter of `taste.md`. The ceiling is always twice the budget in force.

## Review findings

Lint also lists things only a person can judge. They never change the result: fix each one, or say why it stays.

| Code | What it saw |
|---|---|
| `dead-link` | A link to `#`, to nothing, or to an id that is not on the page. |
| `cut-text` | Text cut off by an ellipsis or a line clamp. |
| `two-primaries` | Two filled buttons within half a screen, outside the navigation. |
| `repeated-figure` | The same number in three or more sections. |

## Declaring a broken rule

At most **2 soft rules** may be broken per page. One line per rule in the brief, in exactly this form:

```text
Surprise: break <rule code> because <reason from the content>
```

Example:

```text
Surprise: break type-scale because the number 2027 is the main character of this event page
```

- The reason must come from the page's content. "It looks good" is not a reason.
- Declared and within the ceiling: noted.
- Undeclared, past the ceiling, or more than 2 rules declared: error.
- Hard rules cannot be declared broken.

## Checking with lint

```bash
python tools/dml.py lint <page.html> --taste <name> --brief <brief.md>
```

Lint measures the rendered page and returns four lists: **errors**, **noted**, **passed**, **review**. It recognises items and exemptions through attributes:

| Attribute | Use |
|---|---|
| `data-item="fx:…"` | On the canvas or block of a library item (`dml.py get` writes it). Lint reads family and role from it. |
| `data-signature`, `data-ornament` | The profile's signature scene and secondary ornament; the family comes from `motif:` in `taste.md`. |
| `data-motif="…"` | A hand-written effect that is not in the library. |
| `data-art` | An image or exhibited artwork drawn in DOM or SVG: exempt from colour, radius and type-scale rules. |
| `data-story`, `data-form="grid:15"` | The story block of `fx:dot-story`: one shape per step, the step in the middle of the screen decides. The whole block counts as 1 effect. |
| `role="timer"` or `<time>` | Clock or countdown: not counted as motion. |

Lint measures most things, not all. Still look at images at 375 and 1440:

- `grid` only checks the edges of large blocks in a section; a centred block or one touching the right edge of the frame counts as correct.
- `rhythm` compares the column positions of blocks, not their content.
- Effects are counted per scroll screen at 1440. A small canvas that stopped drawing does not count; a canvas redrawing an identical frame still does.
- A single-colour gradient tiled at 48px or less is treated as a dot pattern.

## Stopping point

At most **3 rounds** of build → shoot at 375 and 1440 → grade → fix. If a hard rule still fails after 3 rounds, stop and report; do not add effects.

## Source

The hard rules are rewritten for plain HTML from `baseline-ui` in [ibelick/skills](https://github.com/ibelick/skills) (MIT, © Julien Thibeaut, see [LICENSE](../tools/taste/LICENSE-ibelick.txt)), merged with the library's anti-slop list. Unlike the original: animation is not banned (it has a budget), and tracking comes from the profile.
