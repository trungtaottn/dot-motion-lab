# Phase 2: Quality bar into grammar and lint

Back to [plan](plan.md) · Rules source: spec section "Quality bar"
([spec](../reports/261208-0915-spec-sme-biz-component-set.md))

## Context

- `tools/dml_lint.py` has `HARD` and `SOFT` rule lists and loads a taste;
  in-page measurements live in `tools/lint-probe.js`.
- `docs/composition-grammar.md` is written for landing pages. App screens need
  their own grammar that sits beside it, not inside it.

## Requirements

Every rule from the five traits is either checked by lint or listed as a
review item, with the same wording as the spec.

## Files

| Action | File |
|---|---|
| Create | `docs/app-grammar.md`: five traits as hard rules, soft rules and review items; how lint checks each |
| Modify | `tools/dml_lint.py`: new rule group `BIZ_HARD`, enabled when the page has `data-biz` roots or `--biz` is passed |
| Modify | `tools/lint-probe.js`: probes listed below |
| Modify | `tools/dml.py`: `shots` gains `--widths 360,768,1280,1440` and `--print` (A4 and thermal PDF render) |
| Create | `tools/fixtures/biz-bad.html`, `tools/fixtures/biz-good.html`: one page that breaks each rule, one that passes |

## Lint rules to add (`BIZ_HARD`)

| Rule | Probe |
|---|---|
| `tabs-max` | bottom tab bar ≤ 5 items on phone layouts; sidebar ≤ 7 top items on L6 |
| `one-primary` | at most one element with the primary-action role per screen region |
| `target-size` | interactive elements ≥ 44 px; ≥ 56 px inside L5 and staff surfaces |
| `phone-text` | body text ≥ 16 px at 360 width |
| `money-format` | text matching money in `data-biz` roots goes through `biz:money-vnd` (`data-money` attr present) |
| `status-colour` | status colours only via `biz:status-tag`, each tag has text or icon, not colour alone |
| `print-css` | items with device `a4` or `thermal` have `@page` or `@media print` rules |
| `page-weight` | first view under 200 KB before images |
| `vi-glyphs` | a Vietnamese test string renders without fallback-font gaps at each used weight |
| `focus-visible` | L6 interactive elements show a visible focus ring on keyboard focus |
| `no-network` | `data-biz` items make no fetch or XHR during render |

Existing rules (`contrast`, `overflow`, `reduced-motion`, `min-text`, `a11y`)
stay on and apply at the new widths.

## Steps

1. Write `docs/app-grammar.md` (hard rules, soft rules, review list, declared rule breaks the same way as the composition grammar).
2. Add the probes to `lint-probe.js` one rule at a time, each with a fixture case.
3. Wire `BIZ_HARD` into `dml_lint.py`; report rule id, element and a one-line fix hint.
4. Extend `shots` with widths and print renders.

## Validation

- `python tools/dml.py lint tools/fixtures/biz-bad.html --taste work --biz` fails every `BIZ_HARD` rule, one finding each.
- The same command on `biz-good.html` passes.
- Existing demo pages (`demo/ink.html`, `demo/paper.html`) still pass their current lint unchanged.

## Risks

- The `work` taste does not exist until Phase 3: use `graphite` for fixtures until then.
- `vi-glyphs` can be flaky across fonts; compare glyph widths rather than pixels.

## Rollback

Rules are behind `--biz` or `data-biz` detection; revert the phase commit.
