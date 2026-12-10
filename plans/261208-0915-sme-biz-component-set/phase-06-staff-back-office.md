# Phase 6: Staff and back office (groups 7, 8)

Back to [plan](plan.md) · Anatomy: [03-operations.md](anatomy/03-operations.md) · Item done: see [Phase 3](phase-03-foundations-tastes.md)

## Scope (27 items, 7 flows)

- Group 7, staff (12): POS item grid, order panel, pay, paid moment, table map, kitchen ticket, shift open and close, void reason, field order, delivery run, attendance.
- Group 8, back office (15): cash book, expense capture, debt ledger, partial payment, credit limit, stock list, goods receipt, stock count, item merge, Excel import, customer profile, approval request, roles, audit log, tax calendar.
- Flows: `flow-counter-sale`, `flow-shift`, `flow-field-order`, `flow-collect-debt`, `flow-restock`, `flow-stock-count`, and the back-office half of `flow-quote-to-cash`.

## Order inside the phase

1. Counter core: item grid → order panel → pay → paid moment (the 3-tap path from order to paid is the main acceptance test).
2. Shift: open, close, void reason.
3. Back office money: cash book, expense capture, debt ledger, partial payment, credit limit.
4. Back office stock: stock list, goods receipt, stock count, item merge, Excel import.
5. People and control: customer profile, approval request, roles, audit log, tax calendar.
6. Field: field order, delivery run, attendance; table map and kitchen ticket.

## Files

| Action | File |
|---|---|
| Modify | `lib/biz-ui.js` (reuse `appui:data-grid`, `filter-builder`, `file-upload`, `combobox-multi-select`, `modal`, `toasts`, `stepper`, `hold-to-confirm`) |
| Modify | `lib/biz-flows.js` |
| Create | `demo/biz/counter.html` (L5, tablet), `demo/biz/office.html` (L6, desktop), `demo/biz/field.html` (phone) |

## Validation

- Every item meets the Phase 3 definition of done on the `work` taste, including the high-contrast variant for counter and field items.
- From an empty order, paying in cash or QR takes at most 3 taps after items are chosen (scripted click test in the demo page).
- `shift-close` with a difference cannot be confirmed without a note.
- Back-office demo is fully usable by keyboard (`focus-visible` lint rule passes; manual Tab walk recorded).
- `excel-import` imports a real sample `.xlsx` exported from a spreadsheet (parse with a small vanilla JS reader or SheetJS loaded from a vendored file; decide in the phase and record it).

## Risks

- Excel parsing in plain JS: vendoring a library must stay a single static file; record the licence.
- Offline queueing for field items is in-page only (localStorage); real sync belongs to EzyPlatform.
