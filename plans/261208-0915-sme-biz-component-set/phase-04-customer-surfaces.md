# Phase 4: Customer-facing surfaces (groups 1, 2, 4, 5)

Back to [plan](plan.md) · Anatomy: [01-sites.md](anatomy/01-sites.md), [02-customer.md](anatomy/02-customer.md) · Item done: see [Phase 3](phase-03-foundations-tastes.md)

## Scope (51 items, 4 flows, templates)

- Group 1, SME website sections (16) and group 2, Biz website sections (14): `block` kind, in `lib/biz-blocks.js`.
- Group 4, booking (9) and group 5, customer documents (12): `app-ui` kind, in `lib/biz-ui.js`.
- Flows: `flow-book`, `flow-stay`, `flow-quote-to-cash` (customer steps), plus the payment-request part of `flow-online-order`.
- Templates: SME one-page site, Biz company site (both on L1), every document on L2 with its L7 or L8 print face.

## Order inside the phase

1. `doc-client-view` first (every document depends on it), then `payment-request`, `quote`, `receipt`, `invoice-view`, then the other 7 documents.
2. Booking items in flow order: shop card → service → staff → slot → room calendar → review → confirmed → detail → reminder.
3. SME sections, starting with `hero-open-now`, `menu-list`, `hours-location`, `sticky-action-bar` (enough for a first full site), then the rest.
4. Biz sections, starting with `hero-capability`, `product-catalog-b2b`, `rfq-form`, `certifications`, then the rest.
5. Flows and templates once their items exist.

## Files

| Action | File |
|---|---|
| Create | `lib/biz-blocks.js` (sections, `BLOCKS2` format plus biz tags) |
| Modify | `lib/biz-ui.js` (booking and documents) |
| Modify | `lib/patterns.js` or new `lib/biz-flows.js` (flows in `UXFLOWS` format; templates in `UXPAGES` format) |
| Modify | `lib/biz-needs.js` (needs from Mobbin evidence, VCCI, Sapo, late-payment data) |
| Create | `demo/biz/spa-site.html`, `demo/biz/workshop-site.html`, `demo/biz/documents.html` |

## Validation

- Every item meets the Phase 3 definition of done.
- `demo/biz/spa-site.html` (SME, `paper` taste) and `demo/biz/workshop-site.html` (Biz, `graphite` taste) pass `dml.py lint --biz` at 360, 768, 1280, 1440.
- `demo/biz/documents.html` shows all 12 documents; each passes lint on screen and has a correct A4 or thermal print render (`dml.py shots --print`).
- `flow-book` clicks through end to end in the gallery with sample data and fires `biz:booking-confirm`.

## Risks

- Section count is large; keep each section's CSS small by sharing a `.bz-*` base like `S2KIT` in `blocks2.js`.
- Brand tastes: test every section in at least two tastes so no section bakes in one look.
