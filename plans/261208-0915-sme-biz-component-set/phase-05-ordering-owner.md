# Phase 5: Ordering and owner phone (groups 3, 6)

Back to [plan](plan.md) · Anatomy: [02-customer.md](anatomy/02-customer.md) (group 3), [03-operations.md](anatomy/03-operations.md) (group 6) · Item done: see [Phase 3](phase-03-foundations-tastes.md)

## Scope (20 items, 2 flows)

- Group 3, ordering (10): `qr-table-menu`, `item-options`, `cart-drawer`, `order-checkout-vn`, `order-status-track`, `preorder-slot`, `product-detail-shop`, `wholesale-price-tiers`, `zalo-order-message`, `reorder-last`.
- Group 6, owner phone (10): `owner-home` and 9 answer cards, sharing one card frame.
- Flows: `flow-qr-order`, `flow-online-order`.

## Order inside the phase

1. Owner card frame, then `owner-home` with its first-day state (one card with the first useful action, never an empty dashboard).
2. The 9 cards, each with its empty, normal and warning states.
3. Ordering in flow order: menu → options → cart → checkout → status; then the rest.

## Files

| Action | File |
|---|---|
| Modify | `lib/biz-ui.js` |
| Modify | `lib/biz-flows.js` |
| Create | `demo/biz/owner-phone.html` (owner home with all cards, S0/S1/S2 variants), `demo/biz/qr-order.html` |

## Validation

- Every item meets the Phase 3 definition of done; owner cards use `work`, ordering uses a brand taste.
- `owner-home` reorders cards when `topJobs` changes; urgent cards rise to the top.
- `flow-qr-order` and `flow-online-order` click through and fire `biz:order-place` with the right payload.
- Demo pages pass `dml.py lint --biz` at 360 and 768.
