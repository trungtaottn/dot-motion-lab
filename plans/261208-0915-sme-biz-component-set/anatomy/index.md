# Anatomy of the SME and Biz set

What exactly gets built: every item in the
[spec](../../reports/261208-0915-spec-sme-biz-component-set.md), broken into its
parts, its states and variants, how it looks and behaves, and what it exchanges
with EzyPlatform. Library code is plain CSS and vanilla JS; tooling stays Python.

| File | Groups | Items |
|---|---|---|
| [00-foundations.md](00-foundations.md) | 0 Vietnamese business foundations | 12 |
| [01-sites.md](01-sites.md) | 1 SME website sections · 2 Biz website sections | 30 |
| [02-customer.md](02-customer.md) | 3 Ordering · 4 Booking · 5 Customer documents | 31 |
| [03-operations.md](03-operations.md) | 6 Owner phone · 7 Staff · 8 Back office | 37 |
| [04-biz-and-kits.md](04-biz-and-kits.md) | 9 Biz operations · flows · 10 Kits | 4 + 12 flows + 20 kits |

## How to read each item

Totals: the spec's 134 items (114 components and screens, 20 kits), plus 8
shared layouts and 12 flows that the plan's phases build alongside them.

Every component has five lines:

- **Parts**: the smaller pieces it is made of, top to bottom. A part in
  `code` is another item from this set, reused as is.
- **States**: the states it must render (empty, loading, error and so on) and
  its variants.
- **Looks**: what a person sees and how it behaves, on its main device.
- **Data**: what it reads in (`in`) and the events it sends out (`out`).
- **Layout**: which shared layout (L1–L8 below) it sits in.

## Eight shared layouts

Every screen and page in the set is one of these. They are `template` items,
each a CSS grid with named slots that items drop into.

| id | Layout | Device | Slots | Looks |
|---|---|---|---|---|
| L1 | `biz:layout-site` | phone first, up to 1440 | header, sections…, sticky-bar, footer | A one-page site; sections stack; on phone a fixed bottom action bar |
| L2 | `biz:layout-client-view` | phone first | brand, headline, status, document, actions, footer | A narrow centred column (max 640 px) with the business brand on top and one primary action pinned at the bottom on phone |
| L3 | `biz:layout-flow` | phone | top bar with back and step, body, bottom bar with total and next | One step per screen, a progress line, total and "Tiếp tục" fixed at the bottom |
| L4 | `biz:layout-owner` | phone | greeting and date, card stack, bottom tabs (max 5) | A vertical stack of answer cards, the most urgent first |
| L5 | `biz:layout-counter` | tablet landscape, also phone | item area (left, wide), order panel (right), top bar with shift | Two panes; large tiles left, running order and pay button right |
| L6 | `biz:layout-office` | desktop 1280+ | sidebar menu (max 7), toolbar, list, detail drawer | List with filters; clicking a row opens detail on the right without leaving the list |
| L7 | `biz:layout-a4` | print A4, also screen | letterhead, meta block, lines table, totals, terms, signatures | A printable page with fixed margins, page numbers, repeat table header on page break |
| L8 | `biz:layout-thermal` | print 58 / 80 mm | shop name, meta, lines, totals, QR, footer | A narrow monospace-friendly strip, no colour, large total |

## Data and events convention (EzyPlatform)

The lab holds no backend. Every item that shows business data follows one
convention so EzyPlatform can feed it and listen to it.

- Each item's root element carries `data-biz="<item id>"`.
- **In:** the item renders from a plain object set on the element
  (`el.data = {...}`) or from a `<script type="application/json">` child. Each
  item file ships sample data in the same shape, used in the gallery and demos.
- **Out:** the item sends `CustomEvent`s named `biz:<event>` that bubble, with
  the payload in `detail`, for example `biz:order-paid`
  `{orderId, amount, method}`. EzyPlatform listens and persists.
- Field names follow the 12 shared entities (partner, item, order, order line,
  payment, invoice, stock slip, debt, cash entry, staff, shift, approval). They
  are defined once in `lib/biz-entities.js` as plain JS objects with field
  lists, so every item uses the same names.
- No item calls the network itself.

## Shared state vocabulary

Used in every **States** line so the meaning is the same everywhere:
`empty` (nothing yet, with the one action that fills it), `loading`
(skeleton, never a spinner on a blank page), `error` (what happened and what
to do), `offline` (shows last known data and a banner), `readonly`,
`disabled`, and business states from `biz:status-tag`.
