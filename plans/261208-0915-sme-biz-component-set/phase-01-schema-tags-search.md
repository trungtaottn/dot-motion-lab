# Phase 1: Schema, tags and search

Back to [plan](plan.md) · Anatomy: [index](anatomy/index.md)

## Context

- `buildCatalog()` in `lib/guide.js` builds every catalog item from the in-page
  arrays (`APPX`, `BLOCKS2`, `UXFLOWS`, `UXPAGES`, `UXP`, `FD`…) and is exported
  by `scripts/export-data.py` into `data/catalog.json` and `lib/catalog.json`.
- `tools/dml.py search` today only searches Dot items (`dot_items()`); it has
  no path for other kinds. `get` presses the gallery's Copy buttons.
- Scripts load in `index.html` in a fixed order (lines ~669–702); `guide.js`
  must load after the arrays it reads.

## Requirements

- Every `biz:` item carries: `surface` (site, customer, doc, owner, staff,
  back-office), `models`, `levels` (S0–S3), `roles`, `device` (phone, tablet,
  desktop, a4, thermal), `needs` (need ids), `layout` (L1–L8 id).
- New kinds `kit` and `need` appear in the catalog and `counts`.
- Existing item ids and counts stay unchanged.

## Files

| Action | File |
|---|---|
| Create | `lib/biz-entities.js`: `BIZ_ENTITIES`, 12 entities `{id, name, fields:[{key, type, required}], states, relations}` |
| Create | `lib/biz-registry.js`: `BIZ_ITEMS=[]` registry plus `bizItem(def)` helper that validates tags and pushes |
| Create | `lib/biz-needs.js`: `BIZ_NEEDS=[]`, need shape `{id, job, statement, sources:[{type, ref, checked}], confidence}` |
| Create | `lib/biz-kits.js`: `BIZ_KITS=[]`, kit shape `{id, model, level, questions, layouts, on, later, flows, taste}` |
| Modify | `lib/guide.js` `buildCatalog()`: emit `BIZ_ITEMS` with their kind and tags, `kit:` and `need:` items |
| Modify | `index.html`: load the four new files before `guide.js`; add a `#business` gallery section |
| Create | `lib/biz-gallery.js`: renders `#business` grouped by surface, with a filter row (surface, model, level) |
| Modify | `tools/dml.py`: `search --kind biz` path with `--surface --model --level --role --device`; new `check-kit` command |

## Steps

1. Write `biz-entities.js` from the 12 entities in [anatomy/index.md](anatomy/index.md) (partner, item, order, order line, payment, invoice, stock slip, debt, cash entry, staff, shift, approval). Field names in English camelCase; Vietnamese labels in a `label` field.
2. Write `biz-registry.js`: `bizItem({id, kind, name, surface, models, levels, roles, device, layout, needs, desc, css, html, js, sample})`; throw in the console on a missing tag or a duplicate id.
3. Write empty `biz-needs.js` and `biz-kits.js` with one commented example each.
4. Extend `buildCatalog()`: map `BIZ_ITEMS` to catalog rows keeping all tags; map `BIZ_KITS` to `kind:'kit'`; map `BIZ_NEEDS` to `kind:'need'`.
5. Add the `#business` section and `biz-gallery.js`; each card shows name, surface, layout, device and a live preview rendered from `sample`.
6. In `dml.py`: add `biz_items()` reading `data/catalog.json` for ids starting `biz:`; extend `search` with `--kind biz` and the five filters; print `id | surface device layout | levels | use`.
7. Add `dml.py check-kit <kit-id>` checking: every `on` and `later` item exists; each item's `levels` includes the kit level; each kit layout exists; every flow step resolves; every item has at least one existing need. Exit 1 with a list of failures.
8. `export-data.py` also writes `data/biz.json` (and `lib/biz.json`) with each `biz:` item's `css`, `html`, `js` and `sample`; `dml.py get biz:<id>` reads it and prints or writes a standalone snippet (`--out`), so `get` works for `biz:` items without the Copy buttons.
9. Add a dummy kit `kit:demo-s0` with 3 placeholder items (one per surface) and 1 need, to prove the path; remove the dummy at the end of Phase 3 when real items exist.

## Validation

- `ak host gate -- python scripts/export-data.py` prints no duplicate ids; counts for existing kinds equal the numbers before the change (731 total before).
- `python tools/dml.py search --kind biz --surface owner` lists the dummy owner item.
- `python tools/dml.py check-kit kit:demo-s0` exits 0; removing the need makes it exit 1 with a clear message.
- Gallery `#business` renders the 3 dummy items with no console error.

## Risks

- `buildCatalog()` is dense one-line code; keep each new kind on its own line to avoid id changes elsewhere.
- Gallery scripts depend on load order; load `biz-*.js` after `appx.js` and before `guide.js`.

## Rollback

All changes are additive files plus small edits to `guide.js`, `index.html`, `dml.py`; revert the phase commit.
