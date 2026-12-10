# Plan: the SME and Biz set, built into the existing library

Date: 2026-12-08 · Status: **draft, waiting for review**

Inputs:
- What to build: [spec, 134 items in 11 groups, plus the five-trait quality bar](../reports/261208-0915-spec-sme-biz-component-set.md)
- Exactly how each item breaks down and looks: [anatomy/](anatomy/index.md) (parts, states, looks, data hooks, layout; 8 layouts, 12 flows, 20 kits)
- Why: [research and Mobbin check](../reports/261208-0859-research-sme-biz-directions.md)
- How the library already works: [261207-1656-dot-first-skill-system/plan.md](../261207-1656-dot-first-skill-system/plan.md)
- Parked, to study alongside this set: [dither tool ideas, photo to dither in the taste's colours](../reports/261210-1620-research-dither-tool-ideas.md)

## Workspace

The work runs in its own git worktree, separate from the work in progress on
`main`. Not created yet: the base is undecided because `main` holds ~66
uncommitted files (the English translation of `lib/`, `tools/`, `taste/`) that
a worktree from HEAD `42c6ecd` would not contain. Decide before Phase 1:
commit that work first and branch from it (recommended), or branch from HEAD.

## Goal

An agent can build any of the 8 business models in the spec (website,
customer pages and documents, owner and staff app) from library items only,
and every result passes the five-trait quality bar by lint and review.

## Where each kind of thing lives

The library already has a kind for almost everything the spec asks for. The
work is mostly filling those kinds with `biz:` content and adding the rules
and checks, not inventing a new system.

| What the spec needs | Existing kind | File and format today | What changes |
|---|---|---|---|
| Components (fields, POS pieces, owner cards, back-office tools) | `app-ui` | `lib/appx.js`: `{n, d, css, html, js}` | New file `lib/biz-ui.js` in the same format, plus tags |
| Website sections and document sections | `block` | `lib/blocks2.js`: `{k, n, d, use, avoid, ind, css, html}` | New file `lib/biz-blocks.js` in the same format |
| Layouts (page and screen skeletons: client view, owner home, counter, list + detail, A4, thermal) | `template` | `lib/patterns.js` `UXPAGES`: `{id, name, why, s:[[section, role]]}` | New templates whose sections point at `biz:` items; add a `device` and `layout` field |
| Presentation (how a page is put together) | taste + grammar | `taste/<name>/`, `docs/composition-grammar.md` | New taste `taste/work/`; new doc `docs/app-grammar.md` holding the five-trait rules |
| Flows (book, order to pay, quote to cash, shift, approval) | `flow` | `UXFLOWS`: `{id, name, goal, steps:[[step, pattern, note]]}` | New flows whose steps point at `biz:` items and patterns |
| UX rules per situation (void with reason, no setup wizard, Zalo face) | `pattern` | `UXRAW` rows in `lib/patterns.js` | New rows tagged `biz` |
| Business rules (VND, tax code, address, accessibility numbers) | `foundation` | `FD` in `lib/found.js` | New foundation entries for the VN rules |
| Kits per business model and level | none | — | New kind `kit` in `lib/biz-kits.js`: model, level, items on, templates, flows |
| Evidence per item | none | — | New kind `need` in `lib/biz-needs.js`; every `biz:` item carries `needs:[ids]` |
| UX management (checking all of the above) | lint, search | `tools/dml.py`, `dml_lint.py`, `lint-probe.js` | New lint rules, new search filters, a kit check |

Everything is registered in `buildCatalog()` (`lib/guide.js`), exported by
`scripts/export-data.py` into `data/`, shown in the gallery (`index.html`), and
found by `dml.py search` and `dml.py get`. No hand-written files in `data/`.

New tags on every `biz:` item: `surface` (site, customer, doc, owner, staff,
back-office), `models`, `levels` (S0–S3), `roles`, `device` (phone, tablet,
desktop, a4, thermal), `needs`.

## Phases

Detailed phase files (context, files, steps, validation, risks):
[1 schema](phase-01-schema-tags-search.md) ·
[2 lint](phase-02-quality-bar-lint.md) ·
[3 foundations](phase-03-foundations-tastes.md) (holds the per-item definition of done) ·
[4 customer](phase-04-customer-surfaces.md) ·
[5 ordering and owner](phase-05-ordering-owner.md) ·
[6 staff and back office](phase-06-staff-back-office.md) ·
[7 Biz ops](phase-07-biz-operations.md) ·
[8 kits and eval](phase-08-kits-skill-eval.md)

Item counts per phase: 12 + 8 layouts (P3), 51 (P4), 20 (P5), 27 (P6), 4 (P7) = 114 items; 12 flows across P4–P7; 20 kits in P8.

### Phase 1: Schema, tags and search
- Add the tags above to `buildCatalog()`; add kinds `kit` and `need`.
- `dml.py search` gains `--surface --model --level --role --device`.
- New `dml.py check-kit <kit>`: every item exists, fits the kit's level and
  roles, every flow step points at an existing item, every item has a need.
- Gallery: a "Business" section that lists `biz:` items by surface.
- Done when: a dummy kit with 3 items is found by search and passes `check-kit`.

### Phase 2: Quality bar into grammar and lint
- Write `docs/app-grammar.md`: the five traits as rules, the same structure as
  `composition-grammar.md` (hard rules, soft rules, how lint checks them).
- Add lint rules to `dml_lint.py` and `lint-probe.js`: tab count, one primary
  action, touch target size by surface, min text 16 px on phone, money format,
  status colour by tag, print CSS present for `a4`/`thermal`, page weight,
  Vietnamese diacritics render, keyboard focus on back-office items.
- `dml.py shots` gains 360 and 768 widths and a print render.
- Done when: a deliberately bad sample page fails each new rule and a fixed
  copy passes.

### Phase 3: Foundations and tastes (spec group 0)
- 12 foundation pieces in `lib/biz-ui.js` and VN rules in `FD`.
- `taste/work/` (dense screens, large targets, tabular numbers, high-contrast
  variant) and a rule in `docs/taste-profiles.md` for brand tastes made from a
  business's logo and colour.
- Done when: every piece passes `lint --items` with `work` and with one brand taste.

### Phase 4: Customer-facing surfaces (spec groups 1, 2, 4, 5)
- Website sections for SME (16) and Biz (14) in `lib/biz-blocks.js`.
- Booking (9) and customer documents (12) in `lib/biz-ui.js`, all documents on
  the shared `doc-client-view` layout, each with phone and print faces.
- Templates: SME site, Biz site, client view, booking; flows: booking, quote to
  acceptance, payment request to paid.
- Done when: one SME and one Biz site plus every document pass lint at all
  widths and in print.

### Phase 5: Ordering and owner phone (spec groups 3, 6)
- Ordering (10) and owner cards (10); templates: QR menu, owner home by role.
- Flows: order to pay, owner approval.

### Phase 6: Staff and back office (spec groups 7, 8)
- Counter, field and back-office items (27) on the `work` taste.
- Templates: counter (tablet), list + detail (desktop), count on phone.
- Flows: open shift → sell → close shift; goods receipt; stock count; debt
  collection; Excel import.

### Phase 7: Biz operations (spec group 9)
- Work order, material norm, production report, dispatch plan, linked to the
  MES template and `appui:machine-table`.

### Phase 8: Kits, skill and eval (spec group 10)
- 20 kits in `lib/biz-kits.js`, each passing `check-kit`.
- Agent guidance: the 6 questions and the assembly steps from the "SME cần gì"
  doc, as a reference in `skills/i-design/references/` (or a separate skill,
  see questions).
- Eval: one brief per business model; pass when the agent picks the right kit,
  `check-kit` passes, every page passes lint. Then SUS with at least 5 real
  users per model, target 80.

Needs cards run alongside all phases: each item gets at least one `need` before
it ships; low-confidence needs (one desk source) are marked so, as the "SME cần
gì" doc requires.

## Assumptions (change the plan if wrong)

1. All library code is plain CSS and vanilla JS (no frameworks), following
   Google's modern web guidance. The backend core is EzyPlatform: items that
   need data or persistence expose data hooks and events for EzyPlatform and
   ship with sample data; no backend code lives in the lab. (Settled
   2026-12-08.)
2. UI copy is Vietnamese; code, tags and docs are English.
3. `biz:` items live in new `lib/biz-*.js` files and show as their own gallery
   section, but use the same kinds, so search and get work unchanged.

## Unresolved questions

1. Agent guidance: extend `i-design`, or a separate `i-biz` skill that reuses
   its tastes and lint?
2. Who runs the user tests for SUS, and with which businesses?
