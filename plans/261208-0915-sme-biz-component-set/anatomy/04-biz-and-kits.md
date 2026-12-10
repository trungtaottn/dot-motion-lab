# Group 9, flows and group 10 kits

Back to [index](index.md).

## Group 9: Biz operations (4)

Desktop items in layout L6, with phone views for the shop floor. They build on
`appui:machine-table`, `appui:oee-gauge-card`, `appui:drag-and-drop-kanban`
and the MES template.

### `biz:work-order` · Work order
- **Parts:** order header (product, quantity, due date, customer order link), material list from the norm with availability, operations list with progress, kanban of orders by stage.
- **States:** planned, released, in progress, paused (reason), done, late.
- **Looks:** kanban on desktop; on the floor phone one order card with big start, pause and done buttons.
- **Data:** in `{workOrder, materials, operations}`; out `biz:wo-start`, `biz:wo-pause {reason}`, `biz:wo-done {qty, scrap}`.

### `biz:material-norm` · Material norm
- **Parts:** product, version, material rows (material, quantity per unit, unit, scrap %), cost roll-up.
- **States:** draft, active, replaced.
- **Looks:** tree for sub-assemblies, table for leaf materials.
- **Data:** in `{norm}`; out `biz:norm-save`.

### `biz:production-report` · Shift production report
- **Parts:** shift and line, planned versus actual output, scrap with reasons, downtime with reasons, OEE gauge, note, submit.
- **States:** filling, submitted, approved.
- **Looks:** big numbers for output and scrap; reason chips for fast input on the floor.
- **Data:** out `biz:shift-report {...}`.

### `biz:dispatch-plan` · Dispatch plan
- **Parts:** orders ready to ship, routes or vehicles as columns, load per vehicle (weight, volume) against capacity, drag orders into vehicles, print delivery notes.
- **States:** planning, overloaded vehicle (warning), dispatched.
- **Looks:** drag-and-drop columns with a capacity bar on each vehicle.
- **Data:** in `{orders, vehicles}`; out `biz:dispatch {vehicleId, orderIds}`.

## Flows (12)

Flows are `flow` items: ordered steps, each step pointing at an item above.
They are what the agent follows when it builds a screen sequence.

| id | Flow | Steps (items) | Ends with event |
|---|---|---|---|
| `biz:flow-book` | Book a service | booking-shop-card → service-picker → staff-picker → slot-picker → booking-review → booking-confirmed → booking-detail | `biz:booking-confirm` |
| `biz:flow-stay` | Book a stay | booking-shop-card → room-calendar → booking-review → booking-confirmed | `biz:booking-confirm` |
| `biz:flow-qr-order` | Order at the table | qr-table-menu → item-options → cart-drawer → order-checkout-vn (dine in) → order-status-track | `biz:order-place` |
| `biz:flow-online-order` | Order online | menu-tabs or product-detail-shop → cart-drawer → order-checkout-vn → payment-request → order-status-track | `biz:order-place` |
| `biz:flow-counter-sale` | Sell at the counter | shift-open (once) → pos-item-grid → pos-order-panel → pos-pay → pos-paid-moment → receipt | `biz:order-paid` |
| `biz:flow-shift` | Run a shift | shift-open → (sales) → void-reason (when needed) → shift-close → card-shift on the owner phone | `biz:shift-closed` |
| `biz:flow-quote-to-cash` | Quote to cash | quote → order-confirmation → delivery-note → invoice-view → payment-request → receipt | `biz:transfer-claimed` |
| `biz:flow-field-order` | Field order with approval | field-order → credit-limit check → approval-request → card-approvals → order-confirmation | `biz:approval-decide` |
| `biz:flow-collect-debt` | Collect a debt | card-who-owes or debt-ledger → payment-reminder → payment-request → partial-payment | `biz:payment-record` |
| `biz:flow-restock` | Restock | card-low-stock → goods-receipt → stock-list | `biz:goods-received` |
| `biz:flow-stock-count` | Count stock | stock-count (phone) → stock-count (desktop review) → approval-request when large → stock-list | `biz:stock-adjust` |
| `biz:flow-produce` | Make and ship | work-order → production-report → dispatch-plan → delivery-run → delivery-note | `biz:delivered` |

## Group 10: Kits (20)

A kit is a plain JS object in `lib/biz-kits.js`:
`{id, model, level, questions, layouts, on:[items], later:[items], flows, taste}`.
`on` is what the agent builds first; `later` is listed in its output but not
built. Each level adds items to the one before; nothing on screen is replaced
when a business moves up a level.

### Café and restaurant (3)
| Level | Adds | Layouts | Flows |
|---|---|---|---|
| S0 | hero-open-now, menu-list, story-owner, promo-voucher, hours-location, contact-channels, sticky-action-bar, pos-item-grid, pos-order-panel, pos-pay, receipt, card-sales-today, card-cash-now | L1, L4, L5, L8 | counter-sale |
| S1 | qr-table-menu, item-options, table-map, kitchen-ticket, shift-open, shift-close, void-reason, card-shift, card-voids, invoice toggle in pos-pay, invoice-view, card-tax-due | + L3 | qr-order, shift |
| S2 | roles-permissions, audit-log, stock-list, goods-receipt, card-low-stock, branch-finder, approval-request, card-approvals | + L6 | restock |

### Retail shop (3)
| Level | Adds | Layouts | Flows |
|---|---|---|---|
| S0 | hero-open-now, product-detail-shop, zalo-order-message, pos-item-grid (retail), pos-order-panel, pos-pay, receipt, card-sales-today | L1, L4, L5, L8 | counter-sale |
| S1 | customer-profile, loyalty-teaser, promo-voucher, invoice-view, stock-list, card-low-stock, shift-open, shift-close, excel-import, item-merge | + L6 | shift, restock |
| S2 | goods-receipt, stock-count, roles-permissions, audit-log, branch-finder, card-best-items | — | stock-count |

### Spa, salon and clinic (3)
| Level | Adds | Layouts | Flows |
|---|---|---|---|
| S0 | hero-open-now, service-list, gallery-space (before/after), reviews-local, story-owner, booking-shop-card, service-picker, slot-picker, booking-review, booking-confirmed, booking-detail, reminder-message | L1, L3 | book |
| S1 | team-staff, staff-picker, customer-profile, pos-pay, receipt, card-sales-today, attendance | + L4, L5 | counter-sale |
| S2 | loyalty-teaser, roles-permissions, stock-list, card-best-items, audit-log | + L6 | restock |

### Online seller (2)
| Level | Adds | Layouts | Flows |
|---|---|---|---|
| S0 | product-detail-shop, menu-tabs, cart-drawer, order-checkout-vn, preorder-slot, zalo-order-message, payment-request, order-status-track, card-sales-today | L1, L2, L3, L4 | online-order |
| S1 | stock-list, card-low-stock, excel-import, customer-profile, reorder-last, cash-book | + L6 | restock |

### Distributor and wholesale (3)
| Level | Adds | Layouts | Flows |
|---|---|---|---|
| S1 | hero-capability, product-catalog-b2b, price-list-doc, wholesale-price-tiers, quote, order-confirmation, invoice-view, debt-ledger, partial-payment, debt-statement, payment-reminder, card-who-owes | L1, L2, L4, L6, L7 | quote-to-cash, collect-debt |
| S2 | field-order, credit-limit, approval-request, card-approvals, delivery-run, delivery-note, stock-list, goods-receipt, roles-permissions | + L5 | field-order, restock |
| S3 | dealer-locator, become-dealer, stock-count, audit-log, dispatch-plan, tax-calendar | — | stock-count |

### Project services: agency, construction (2)
| Level | Adds | Layouts | Flows |
|---|---|---|---|
| S1 | hero-capability, clients-projects, process-steps-b2b, rfq-form, quote (with intro, milestones), contract-accept, milestone-schedule, payment-request, cash-book | L1, L2, L6, L7 | quote-to-cash |
| S2 | expense-capture, approval-request, debt-ledger, card-who-owes, roles-permissions | + L4 | collect-debt |

### Small factory and workshop (2)
| Level | Adds | Layouts | Flows |
|---|---|---|---|
| S2 | hero-capability, capability-grid, product-catalog-b2b, spec-sheet, factory-tour, certifications, rfq-form, quote, work-order, material-norm, production-report, stock-list, goods-receipt | L1, L2, L6, L7 | quote-to-cash, produce, restock |
| S3 | dispatch-plan, delivery-run, export-markets, company-facts, careers-factory, roles-permissions, audit-log, approval-request | + L4 | stock-count |

### Homestay and rental (2)
| Level | Adds | Layouts | Flows |
|---|---|---|---|
| S0 | hero-open-now, gallery-space, reviews-local, hours-location, booking-shop-card, room-calendar, booking-review, booking-confirmed, booking-detail | L1, L3 | stay |
| S1 | payment-request, cash-book, customer-profile, card-cash-now, reminder-message | + L2, L4, L6 | — |

Every kit also gets these by default, so the tables do not repeat them:

- the 12 foundations (group 0) and `doc-client-view`;
- `faq-local` and `footer-local` when the kit uses L1 for an SME site;
- `owner-home` when the kit uses L4;
- `pos-paid-moment` whenever `pos-pay` is on;
- `attendance` from S1 up in kits with staff shifts (café, retail, spa).
