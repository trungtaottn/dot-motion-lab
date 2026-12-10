# SME and Biz component set: the full inventory

Date: 2026-12-08 · Status: proposal for review · Follows
[261208-0859-research-sme-biz-directions.md](261208-0859-research-sme-biz-directions.md)

## What this is

The complete set of pieces the library needs so an agent can build any of the
common things an SME or a B2B company asks for: its website, its customer pages
and documents, and its day-to-day operations app. Every piece below is named,
has a one-line job and its variants, and says what it reuses from the current
catalog. Nothing here is a slice or an example; the build order at the end only
sequences the work, it does not cut any of it.

Sources for each group: the 8-jobs map in the "SME cần gì" doc, the market
research report above, and the Mobbin check (Square, HoneyBook, Jobber, Fresha,
Squarespace, Mercury, Monte and others).

Naming: every new item gets the id prefix `biz:` and a `surface` tag
(`site`, `customer`, `doc`, `owner`, `staff`, `back-office`), plus the three
axes from the doc: business model, maturity level (S0–S3), role.

Totals: **11 groups, 134 items** (12 foundation pieces, 102 components
and screens, 20 kits). All 134 are new items; 17 existing catalog items
(15 `appui:` pieces, the checkout flow and the MES template) are reused inside them, as each
group's "Reuses" line says.

## 0. Vietnamese business foundations (12)

Small parts every other group uses. They are what makes output look Vietnamese
and correct rather than translated.

| id | Component | Job | Variants |
|---|---|---|---|
| `biz:money-vnd` | VND amount | Format `1.250.000 ₫`, short form `1,25 tr`, negative and due states | inline, large, tabular |
| `biz:money-words` | Amount in words | "Một triệu hai trăm năm mươi nghìn đồng" for invoices and receipts | — |
| `biz:tax-id-field` | Tax code field | Enter MST, look up company name and address, show valid/invalid | personal, company |
| `biz:address-2level` | Address field | Province/city → ward/commune (two-level since 7/2025) + street | full, compact |
| `biz:phone-field` | Phone field | VN mobile format, Zalo badge when the number has Zalo | — |
| `biz:vietqr` | VietQR block | Dynamic QR with amount and transfer note, bank logo, copy account | card, inline, print |
| `biz:zalo-share` | Zalo send | "Gửi qua Zalo" button and the preview card the customer sees in chat | button, card |
| `biz:status-tag` | Business status tag | Paid, partly paid, overdue, awaiting approval, cancelled, draft | soft, solid |
| `biz:date-vn` | Date and period | `08/12/2026`, "Hôm nay", "Tháng 12", tax periods (quarter, month) | — |
| `biz:thermal-58-80` | Thermal print layout | Receipt and kitchen ticket at 58 mm and 80 mm | 58, 80 |
| `biz:a4-doc` | A4 document frame | Page frame for quotes, invoices, statements, with print CSS | portrait, landscape |
| `biz:taste-work` | Work-screen taste | Taste profile for dense screens: large touch targets, tabular numbers, Vietnamese-safe fonts, low motion | light, dark (night shift) |

## 1. SME website sections (16)

For local shops: café, restaurant, spa, salon, retail, homestay, clinic, gym.
Mobbin shows these win on identity (illustration, one brand colour, live
details), so each section must take the taste and a signature moment.

| id | Component | Job | Variants |
|---|---|---|---|
| `biz:hero-open-now` | Hero with live status | Name, one line, "Đang mở · đến 22:00", main CTA (book, order, call) | photo, illustration, type-only |
| `biz:menu-list` | Menu or price list | Typographic list by category, price, notes, sizes | 1–3 columns, with photos |
| `biz:menu-tabs` | Menu with category tabs | Category tabs and item cards | grid, list |
| `biz:service-list` | Service list | Service, duration, "từ" price, book button | grid, list |
| `biz:hours-location` | Hours and location | Opening hours, holiday hours, address, map, directions | one branch, many branches |
| `biz:branch-finder` | Branch finder | Search branches, list plus map, open/closed state | — |
| `biz:gallery-space` | Space gallery | Photos of the shop, before/after for spa and salon | carousel, masonry, before/after |
| `biz:reviews-local` | Reviews | Google/Facebook rating, quotes, photo reviews | strip, grid |
| `biz:promo-voucher` | Promotion | Current offer, voucher code, expiry | banner, card |
| `biz:loyalty-teaser` | Loyalty teaser | Points and member tiers, join via Zalo | — |
| `biz:contact-channels` | Contact channels | Call, Zalo, Messenger, map in one block | row, floating bar on mobile |
| `biz:sticky-action-bar` | Mobile action bar | Fixed bottom bar: call, Zalo, book or order | 2–4 actions |
| `biz:team-staff` | Staff or specialists | Photos, skills, "book with this person" | — |
| `biz:story-owner` | Owner's story | Short story, founding year, owner photo | — |
| `biz:faq-local` | Local FAQ | Parking, payment methods, kids, pets, invoices | — |
| `biz:footer-local` | Local footer | Business registration info, tax code, hours, map link | — |

## 2. Biz (B2B company) website sections (14)

For distributors, small factories, workshops, logistics, construction,
agencies. These sites sell trust and capacity, not mood.

| id | Component | Job | Variants |
|---|---|---|---|
| `biz:hero-capability` | Capability hero | What we make or do, for whom, key number, RFQ CTA | factory photo, product shot |
| `biz:capability-grid` | Capabilities | Processes, machines, capacity per month | grid, table |
| `biz:product-catalog-b2b` | B2B product catalog | Product families, specs, MOQ, "request price" not "buy" | grid, spec table |
| `biz:spec-sheet` | Spec sheet | Technical table with download | — |
| `biz:factory-tour` | Factory and facilities | Photos or video of plant, area, lines | — |
| `biz:certifications` | Certifications | ISO, HACCP, FSC, CE, with numbers and validity | strip, grid |
| `biz:clients-projects` | Clients and projects | Logos, project cards with scope, location, year | logos, case cards |
| `biz:process-steps-b2b` | How we work | Inquiry → sample → quote → production → delivery | horizontal, vertical |
| `biz:rfq-form` | Request for quote | Product, quantity, spec file, deadline, company info with tax code | short, full |
| `biz:dealer-locator` | Dealer and agent locator | Find a dealer by province | — |
| `biz:become-dealer` | Become a dealer | Terms, benefits, application form | — |
| `biz:export-markets` | Export markets | Map of markets, languages, incoterms | — |
| `biz:company-facts` | Company facts | Founded, staff, area, capital, legal info | — |
| `biz:careers-factory` | Hiring | Open positions for workers and office, apply via Zalo | — |

## 3. Ordering and catalog for customers (10)

Customer-side ordering: online menu, QR at the table, Zalo shop, pre-order.

| id | Component | Job | Variants |
|---|---|---|---|
| `biz:qr-table-menu` | QR table menu | Opened from a table QR: menu, add to order, call staff | — |
| `biz:item-options` | Item options | Size, sugar, ice, toppings, notes, price change | sheet, inline |
| `biz:cart-drawer` | Cart | Lines, options, notes, total | drawer, page |
| `biz:order-checkout-vn` | Checkout | Name, phone, address, delivery or pickup, COD or VietQR | delivery, pickup, dine-in |
| `biz:order-status-track` | Order status | Received → preparing → delivering → done | — |
| `biz:preorder-slot` | Pre-order time slot | Choose pickup or delivery time | — |
| `biz:product-detail-shop` | Product detail | Photos, variants, stock state, order via Zalo | — |
| `biz:wholesale-price-tiers` | Price by quantity | Tier table, price per customer group | — |
| `biz:zalo-order-message` | Order via Zalo | Builds the order text and opens Zalo chat | — |
| `biz:reorder-last` | Reorder | Repeat a previous order in one tap | — |

Reuses: `flow:flow-checkout` for the step structure.

## 4. Booking (9)

Service shops: spa, salon, clinic, gym, garage, homestay. Shape taken from the
Fresha flow on Mobbin.

| id | Component | Job | Variants |
|---|---|---|---|
| `biz:booking-shop-card` | Shop header | Name, rating, open state, address, "Đặt lịch" | — |
| `biz:service-picker` | Service picker | Categories, duration, price, add-ons | — |
| `biz:staff-picker` | Staff picker | Any staff or a named one, with photo | — |
| `biz:slot-picker` | Date and time slots | Date strip and time chips, full slots greyed, waitlist link | — |
| `biz:room-calendar` | Room and stay calendar | Nights, room types, availability, deposit | homestay, rental |
| `biz:booking-review` | Review and deposit | Summary, cancellation rule, deposit by VietQR | — |
| `biz:booking-confirmed` | Confirmed moment | Full-screen confirmation with one motion moment | — |
| `biz:booking-detail` | Booking detail | Add to calendar, directions, message via Zalo, reschedule, cancel | — |
| `biz:reminder-message` | Reminder message | Zalo or SMS text and the landing it opens | day before, 2 hours before |

Reuses: `appui:date-picker-range` for longer stays.

## 5. Customer documents (12)

Pages and printouts the customer of the business receives. Mobbin shows one
shared shape: sentence headline with amount, due date and status, paper
preview with download, one primary and one soft action. Every document has
two faces: the mobile page opened from Zalo and the A4 or thermal printout.

| id | Component | Job | Variants |
|---|---|---|---|
| `biz:doc-client-view` | Client view frame | The shared shell: brand header, headline, status, document, actions | — |
| `biz:quote` | Quote | Lines, discount, VAT, validity, accept or request changes | simple, with intro and photos, milestones |
| `biz:order-confirmation` | Order confirmation | What was ordered, delivery date, payment terms | — |
| `biz:payment-request` | Payment request | Amount, due date, VietQR, "Tôi đã chuyển khoản" | one-off, deposit, installment |
| `biz:invoice-view` | Invoice view | E-invoice summary, lookup code, download XML or PDF | VAT, sales invoice |
| `biz:receipt` | Receipt | Paid lines, method, thank-you note | thermal, mobile |
| `biz:delivery-note` | Delivery note | Items delivered, receiver signature | — |
| `biz:debt-statement` | Debt statement | Opening balance, invoices, payments, balance, confirm | monthly, by date range |
| `biz:payment-reminder` | Payment reminder | Polite text by days overdue, link to payment request | gentle, firm, final |
| `biz:contract-accept` | Contract acceptance | Terms, sign or tick to accept, date | — |
| `biz:milestone-schedule` | Milestone payments | Stages, amounts, deposit, state per stage | — |
| `biz:price-list-doc` | Price list | Printable or shareable price list for dealers | A4, mobile |

## 6. Owner on the phone (10)

The owner checks the business in 2–5 minutes, several times a day. Each card
answers one question from the 8-jobs map.

| id | Component | Job | Variants |
|---|---|---|---|
| `biz:owner-home` | Owner home | Stack of answer cards, today first, no empty dashboard | S0, S1, S2 |
| `biz:card-cash-now` | Cash now | Cash in drawer, bank, wallets, total today | — |
| `biz:card-sales-today` | Sales today | Revenue, orders, compare with same day last week | — |
| `biz:card-who-owes` | Who owes me | Top overdue customers, total by age | — |
| `biz:card-low-stock` | Running low | Items below alert level, reorder | — |
| `biz:card-shift` | Shift status | Open shift, cashier, cash difference at close | — |
| `biz:card-approvals` | Waiting for me | Approval requests with approve or reject in one tap | — |
| `biz:card-voids` | Voids and edits | Cancelled and edited orders today, by whom, why | — |
| `biz:card-tax-due` | Tax due | Next filing date, what to file | — |
| `biz:card-best-items` | Best items | Top sellers and top margin, versus last period | — |

Reuses: `appui:dashboard-shell` for the desktop version,
`appui:notification-list` for the approvals feed.

## 7. Staff at the counter and in the field (12)

Standing, one hand, rush hour. Large targets, few steps.

| id | Component | Job | Variants |
|---|---|---|---|
| `biz:pos-item-grid` | Item grid | Category tabs, large item tiles, search, barcode | café, retail |
| `biz:pos-order-panel` | Order panel | Lines, quantity, options, discount, table or takeaway | tablet, phone |
| `biz:pos-pay` | Take payment | Cash with change, VietQR auto-match, card, on credit | — |
| `biz:pos-paid-moment` | Paid confirmation | Clear "Đã nhận tiền" state with the matched transfer | — |
| `biz:table-map` | Table map | Tables by area, state, time seated, merge and move | — |
| `biz:kitchen-ticket` | Kitchen ticket and screen | Ticket print and kitchen display, done state | print, screen |
| `biz:shift-open` | Open shift | Opening cash count | — |
| `biz:shift-close` | Close shift | Count by denomination, expected versus counted, difference | — |
| `biz:void-reason` | Void with reason | Cancel or edit an item with required reason | — |
| `biz:field-order` | Field sales order | Order at the customer's shop, credit limit check, photo | — |
| `biz:delivery-run` | Delivery run | Stops in order, collect cash, proof photo | — |
| `biz:attendance` | Check-in | Clock in and out with photo or location | — |

Reuses: `appui:hold-to-confirm` for voids, `appui:segmented-tabs`.

## 8. Back office on desktop (15)

Accountant, warehouse, manager. Keyboard, many rows, Excel in and out.

| id | Component | Job | Variants |
|---|---|---|---|
| `biz:cash-book` | Cash book | Income and expense with photo of receipt, by account | — |
| `biz:expense-capture` | Expense capture | Photo of receipt, amount, category, deductible flag | phone, desktop |
| `biz:debt-ledger` | Debt ledger | Receivables and payables by partner and age | — |
| `biz:partial-payment` | Record payment | Apply a payment to one or many invoices | — |
| `biz:credit-limit` | Credit limit | Limit per customer, usage bar, block or ask approval | — |
| `biz:stock-list` | Stock list | On hand, low-stock level, value, by location | — |
| `biz:goods-receipt` | Goods receipt | Receive from supplier, scan, quantity, cost | — |
| `biz:stock-count` | Stock count | Count on phone, difference against system, adjust | — |
| `biz:item-merge` | Merge duplicates | Find items with similar names and merge | — |
| `biz:excel-import` | Excel import | Upload, map columns, preview errors, import | — |
| `biz:customer-profile` | Customer profile | Phone lookup, history, points, debts, notes | — |
| `biz:approval-request` | Approval request | Request spend or discount, approver, comment trail | — |
| `biz:roles-permissions` | Roles | Owner, manager, cashier, warehouse, accountant | — |
| `biz:audit-log` | Audit log | Who changed what and when, with reason | — |
| `biz:tax-calendar` | Tax calendar | Periods, deadlines, what to file, household ledger | — |

Reuses: `appui:data-grid`, `appui:filter-builder`, `appui:file-upload`,
`appui:combobox-multi-select`, `appui:modal`, `appui:toasts`, `appui:stepper`.

## 9. Biz operations (4)

For small factories and warehouses, building on the MES template and the
owner's WMS/MES experience.

| id | Component | Job | Variants |
|---|---|---|---|
| `biz:work-order` | Work order | Product, quantity, materials, due date, progress | — |
| `biz:material-norm` | Material norm | Bill of materials per product | — |
| `biz:production-report` | Shift production report | Output, scrap, downtime per line | — |
| `biz:dispatch-plan` | Dispatch plan | Orders by route and vehicle, load | — |

Reuses: `appui:machine-table`, `appui:oee-gauge-card`, `appui:drag-and-drop-kanban`,
template MES system.

## 10. Kits by business model (20)

A kit picks the pieces above for one business model at one maturity level. It
is the starting point the agent loads; the owner's top 1–2 jobs decide which
blocks are switched on first.

| Kit | Website | Customer | Owner and staff |
|---|---|---|---|
| Café / restaurant · S0, S1, S2 | group 1 | QR menu, ordering, receipt | POS, table map, kitchen, shifts, owner home |
| Retail shop · S0, S1, S2 | group 1 | product detail, Zalo order, receipt | POS retail, stock, customers, owner home |
| Spa / salon / clinic · S0, S1, S2 | group 1 | booking, reminders, deposit | schedule, customers and packages, shifts |
| Online seller (social, marketplaces) · S0, S1 | group 1 | Zalo order, order status | orders, COD reconciliation, stock |
| Distributor / wholesale · S1, S2, S3 | group 2 | quote, price tiers, debt statement | field order, credit limit, debt ledger, delivery |
| Project services (agency, construction) · S1, S2 | group 2 | quote with milestones, contract, payment request | projects, milestones, cash book |
| Small factory / workshop · S2, S3 | group 2 | RFQ, quote, delivery note | work orders, materials, production report, stock |
| Homestay / rental · S0, S1 | group 1 | room calendar, deposit, check-in info | bookings, cleaning status, cash book |

## Quality bar: five traits, each made checkable

Every item in the set must meet these five traits. Each trait is written as
rules with numbers so `dml.py lint` or a review can check it, the same way the
hard rules work for Dot pages. "Lint" marks what a script can check; "review"
marks what a person or the agent's screenshot review must check.

### 1. Simple, obvious navigation

| Rule | Check |
|---|---|
| A phone app has at most 5 bottom tabs; a desktop back office has at most 7 top-level menu items | lint |
| The main job of each kit (take payment, book, accept a quote) is reachable from the first screen in at most 3 taps | review, per kit |
| Labels are the words the owner already uses ("Thu tiền", "Công nợ", "Chốt ca"), never system terms ("Giao dịch", "AR") | review against the needs cards |
| Every screen has one primary action; a second action of equal weight is an error | lint |
| Customer pages opened from Zalo need no login and no menu: one document, one action | lint |
| Back always returns to the previous screen without losing a half-filled form | review |

### 2. Visual consistency

| Rule | Check |
|---|---|
| All colour, type, radius and spacing come from the taste tokens; no hard-coded values | lint (existing rule) |
| One shared shape per surface: every customer document uses `doc-client-view`, every owner card uses the same card frame | lint by item tag |
| One meaning per status colour across the whole set (paid, overdue, awaiting, cancelled) via `biz:status-tag` | lint |
| Money is always `biz:money-vnd`, right-aligned, tabular numbers; dates always `biz:date-vn` | lint |
| The same job looks the same in every kit: "Thu tiền" in the café kit and the distributor kit is one item with variants, not two items | catalog check |

### 3. Responsive across devices

| Rule | Check |
|---|---|
| Design from 360 px wide up; every page is checked at 360, 768, 1280 and 1440 | lint via `dml.py shots` |
| Each surface declares its main device: customer and owner = phone, counter = tablet, back office = desktop; the main device must be perfect, the others must work | review |
| No horizontal scroll at any width; data tables turn into cards under 768 px | lint (existing overflow rule) |
| Print is a device too: documents render on A4 and receipts on 58 and 80 mm thermal paper | lint on print CSS |
| Pages stay usable on a weak connection: first view under 200 KB before images, no layout jump while loading | lint |

### 4. High accessibility

| Rule | Check |
|---|---|
| Text contrast at least WCAG AA (4.5:1), status never shown by colour alone | lint |
| Touch targets at least 44 × 44 px; counter and staff screens at least 56 px | lint |
| Body text at least 16 px on phone; key numbers on owner cards at least 28 px | lint |
| Fonts render Vietnamese diacritics correctly at every weight used | lint against a test string |
| Every action works by keyboard in the back office, with visible focus | lint |
| Motion respects reduced-motion and stays off dense work screens except for state changes (paid, saved, error) | lint (existing rule) |
| Readable in bright light: a high-contrast variant for counter and field screens | review |

### 5. Interaction and light personalization

| Rule | Check |
|---|---|
| Every action gets feedback within 100 ms: pressed state, then a clear result (paid, saved, sent) | review |
| Destructive actions ask for a reason or allow undo; never a bare "Are you sure?" | lint by item tag |
| Personalization is light and comes from data the business already has: kit by business model, home screen by role, owner cards ordered by the owner's chosen top jobs, recent and frequent items first at the counter | review |
| Customer pages carry the business's brand (logo, colour, name) and greet the customer by name when known | lint |
| No setup wizard before the first useful action; settings come after the first sale, booking or quote | review |

### How these are proven

The five traits are the quality bar, not the method. The method is the one in
the "SME cần gì" doc: needs cards from surveys, reviews and interviews, then
testing with real owners and staff.

- Measure with the System Usability Scale (SUS) on each kit, with at least 5
  real users per business model. Target: 80 or more (the cross-study average is
  68; 80 is where users tend to recommend a product).
- Note on the "UCD reaches SUS 94" claim: no source found compares methods by
  SUS. The highest figure found (93.5) came from a single design-thinking
  redesign of a school app, and a user-centered clinical system scored 87–89.
  SUS depends on the product and the test, so it is used here as a target to
  measure, not as proof that one method wins.

## Build order

All groups are in scope. The order below only puts shared parts first so
later groups do not need rework.

1. **Foundations (group 0)** and the `doc-client-view` frame. Every other group
   depends on them.
2. **Customer-facing groups (1, 2, 4, 5)**. They run on the proven page
   pipeline (taste, grammar, lint) and are what Mobbin shows the market invests
   design in.
3. **Ordering (3)** and **owner on the phone (6)**.
4. **Staff (7)** and **back office (8)**, with the `taste-work` profile and
   layout rules for dense screens.
5. **Biz operations (9)**.
6. **Kits (10)**, then an eval: one brief per kit, checking that the agent
   picks the right kit and that every page passes lint.

## Unresolved questions

1. ~~Output form for groups 6–9~~ Settled 2026-12-08: plain CSS and vanilla JS
   only; data and persistence come from EzyPlatform through hooks, with sample
   data in the lab.
2. UI copy language: Vietnamese copy with English code and docs (the default
   assumed here)?
3. Should `biz:` items live in a new library file (`lib/biz*.js`) and show in
   the gallery as their own style, or be tagged into the existing groups?
