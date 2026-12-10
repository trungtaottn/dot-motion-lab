# Groups 6, 7 and 8: owner, staff and back office (37)

The business's own app. All items use the `work` taste. Back to [index](index.md).

## Group 6: Owner on the phone (10)

Every card shares one frame: question as title, one big answer (28 px+),
a comparison or detail line, and one action. Cards sit in layout L4.

### `biz:owner-home` · Owner home
- **Parts:** greeting and date, shop switcher (S2+), card stack ordered by the owner's top jobs, bottom tabs (Trang chủ, Bán hàng, Công nợ, Hàng, Thêm).
- **States:** first day (no data: one card with the first useful action, never an empty dashboard), normal, offline. Variants: S0 (3 cards), S1 (5), S2 (up to 8).
- **Looks:** pull to refresh; urgent cards (approvals, cash difference) jump to the top with a coloured edge.
- **Data:** in `{owner, topJobs, cards}`; out `biz:card-open {card}`.

### `biz:card-cash-now` · Cash now
- **Parts:** total cash now, split rows (két, ngân hàng, ví), money in and out today.
- **States:** normal, unreconciled transfer (warning).
- **Looks:** big total, three small rows under it.
- **Data:** in `{accounts, today}`.

### `biz:card-sales-today` · Sales today
- **Parts:** revenue, order count, average ticket, compare with the same weekday last week (+/−%), hourly sparkline.
- **States:** before opening, during the day, after closing.
- **Looks:** number plus a small arrow and percentage; sparkline in one colour.
- **Data:** in `{revenue, orders, compare, hourly}`.

### `biz:card-who-owes` · Who owes me
- **Parts:** total receivable, age buckets (0–30, 31–60, 60+), top 3 overdue customers with "Nhắc nợ".
- **States:** nothing overdue (calm message), overdue.
- **Looks:** stacked age bar; reminder button opens `biz:payment-reminder`.
- **Data:** in `{debts}`; out `biz:remind {partnerId}`.

### `biz:card-low-stock` · Running low
- **Parts:** count of items under alert level, top 5 items with on-hand and alert level, "Nhập hàng".
- **States:** all fine, low, out of stock.
- **Looks:** list with small bars of on-hand against alert level.
- **Data:** in `{items}`; out `biz:reorder-start`.

### `biz:card-shift` · Shift status
- **Parts:** open shift with cashier and start time, sales so far, last closed shift difference.
- **States:** no open shift, open, closed with difference (warning), closed balanced.
- **Looks:** a difference shows signed and coloured, with the cashier's name.
- **Data:** in `{shift, lastClosed}`.

### `biz:card-approvals` · Waiting for me
- **Parts:** count, request rows (who, what, amount, reason) with approve and reject buttons.
- **States:** none waiting, waiting, just decided (undo for 5 seconds).
- **Looks:** approve is one tap; reject asks for a short reason.
- **Data:** in `{requests}`; out `biz:approval-decide {id, decision, reason}`.

### `biz:card-voids` · Voids and edits
- **Parts:** count and value of voids today, rows (item, by whom, reason, time).
- **States:** none, some, unusual (more than usual: warning).
- **Looks:** plain list; tapping opens the audit log filtered.
- **Data:** in `{voids}`.

### `biz:card-tax-due` · Tax due
- **Parts:** next deadline, what to file, days left, link to the tax calendar.
- **States:** far, within 7 days, overdue.
- **Looks:** countdown in days.
- **Data:** in `{nextDue}`.

### `biz:card-best-items` · Best items
- **Parts:** top 5 by revenue and top 5 by margin (switch), compare with last period.
- **States:** not enough data yet.
- **Looks:** ranked list with small bars.
- **Data:** in `{byRevenue, byMargin, period}`.

## Group 7: Staff at the counter and in the field (12)

Counter items sit in layout L5 (tablet), field items in a phone layout. Touch
targets 56 px minimum.

### `biz:pos-item-grid` · Item grid
- **Parts:** search, category tabs, item tiles (name, price, optional photo or colour), barcode scan button, favourites row.
- **States:** item sold out (greyed, not tappable), item with options (small dot). Variants: café (tiles with colour), retail (search and scan first).
- **Looks:** large tiles in a 4–6 column grid; tapping adds instantly, long press opens options.
- **Data:** in `{categories, items}`; out `biz:item-add`.

### `biz:pos-order-panel` · Order panel
- **Parts:** order type (bàn, mang đi, giao), table chip, customer chip (`biz:phone-field` lookup), lines (name, options, qty stepper, price), discount, notes, total, "Thu tiền" button.
- **States:** empty, has lines, sent to kitchen, paid. Variants: tablet (right pane), phone (bottom sheet).
- **Looks:** the total and pay button always visible.
- **Data:** in `{order}`; out `biz:order-change`, `biz:pay-start`.

### `biz:pos-pay` · Take payment
- **Parts:** amount due, method tabs (tiền mặt, chuyển khoản QR, thẻ, ghi nợ), cash keypad with quick notes (50k, 100k, 200k, 500k) and change, `biz:vietqr` for transfers, split payment, invoice toggle with `biz:tax-id-field`.
- **States:** waiting, partly paid, paid, failed.
- **Looks:** three taps from order to paid; change shown in large numbers.
- **Data:** out `biz:order-paid {orderId, payments, invoiceRequested, buyer}`.

### `biz:pos-paid-moment` · Paid confirmation
- **Parts:** check mark, amount, method, matched transfer line, print and send buttons, "Đơn mới".
- **States:** paid, paid with invoice issued.
- **Looks:** a short state change (under 600 ms), then ready for the next order.
- **Data:** out `biz:receipt-print`, `biz:share`.

### `biz:table-map` · Table map
- **Parts:** area tabs, table shapes placed on a grid, state colour and time seated, actions (open, move, merge, split).
- **States:** per table: free, occupied, waiting for bill, reserved.
- **Looks:** floor plan; drag to move an order to another table.
- **Data:** in `{areas, tables}`; out `biz:table-move`, `biz:table-merge`.

### `biz:kitchen-ticket` · Kitchen ticket and screen
- **Parts:** ticket (table, time, items with options and notes), kitchen screen columns (mới, đang làm, xong), done button per item.
- **States:** new, late (over target time: warning), done. Variants: print (thermal), screen.
- **Looks:** screen tickets age in colour; done items strike through.
- **Data:** in `{tickets}`; out `biz:ticket-done {ticketId, itemId}`.

### `biz:shift-open` · Open shift
- **Parts:** cashier, start time, opening cash by denomination or total, confirm.
- **States:** filling, opened.
- **Looks:** denomination rows with steppers; total updates live.
- **Data:** out `biz:shift-open {staffId, cash}`.

### `biz:shift-close` · Close shift
- **Parts:** expected cash, count by denomination, counted total, difference (signed), transfers and card totals, note required when difference is not zero, confirm, shift report print.
- **States:** counting, balanced, over, short.
- **Looks:** the difference is the hero number; colour plus words ("Thiếu 20.000 ₫").
- **Data:** out `biz:shift-closed {shiftId, counted, difference, note}`.

### `biz:void-reason` · Void with reason
- **Parts:** item or order line, reason chips (khách đổi món, làm sai, hết hàng, khác), note, `appui:hold-to-confirm`.
- **States:** choosing, confirmed, needs approval (above a set amount).
- **Looks:** no void without a reason; hold to confirm avoids slips.
- **Data:** out `biz:void {lineId, reason, note}`.

### `biz:field-order` · Field sales order
- **Parts:** customer pick, credit limit bar, product search with price tier, lines, photo of the shop shelf, submit.
- **States:** within limit, over limit (sends approval request), offline (queued).
- **Looks:** phone, one hand; the limit bar turns warning near the limit.
- **Data:** out `biz:order-place`, `biz:approval-request` when over limit.

### `biz:delivery-run` · Delivery run
- **Parts:** stop list in order (customer, address, items, COD amount), map link, call, collect cash, proof photo, `biz:delivery-note` signature.
- **States:** per stop: pending, arrived, delivered, failed (reason).
- **Looks:** the current stop is a large card; others collapse.
- **Data:** in `{run}`; out `biz:stop-done {stopId, cash, photo}`.

### `biz:attendance` · Check-in
- **Parts:** shift schedule today, clock in and out button, selfie or location check, history list.
- **States:** not started, on shift, on break, done, late.
- **Looks:** one big button with the current time.
- **Data:** out `biz:clock {type, time, photo, geo}`.

## Group 8: Back office on desktop (15)

Items sit in layout L6 (`biz:layout-office`): sidebar, toolbar, list, detail
drawer. Keyboard first, export to Excel everywhere.

### `biz:cash-book` · Cash book
- **Parts:** account tabs, toolbar (date range, add income, add expense, export), entries table (date, type, category, amount, partner, attachment), running balance.
- **States:** empty, normal, unreconciled entries.
- **Looks:** income and expense in separate colours with signs; attachment icon opens the receipt photo.
- **Data:** in `{entries}`; out `biz:cash-entry-add`.

### `biz:expense-capture` · Expense capture
- **Parts:** photo capture or upload (`appui:file-upload`), amount, category, supplier, deductible toggle, note.
- **States:** no photo (warning, still allowed), saved. Variants: phone (camera first), desktop (drop zone).
- **Looks:** photo on top, fields under it.
- **Data:** out `biz:expense-add {...}`.

### `biz:debt-ledger` · Debt ledger
- **Parts:** receivable and payable tabs, partner table (name, balance, oldest due, age bucket, limit), detail drawer with documents, actions (nhắc nợ, ghi nhận trả, gửi đối chiếu).
- **States:** normal, overdue rows, over-limit rows.
- **Looks:** age shown as coloured chips; sorting by oldest due by default.
- **Data:** in `{partners}`; out `biz:remind`, `biz:statement-send`.

### `biz:partial-payment` · Record payment
- **Parts:** partner, amount, method, open invoices list with auto-allocation (oldest first) and manual override, remaining amount.
- **States:** fully allocated, partly allocated, overpaid (credit).
- **Looks:** allocation updates live as the amount is typed.
- **Data:** out `biz:payment-record {partnerId, amount, allocations}`.

### `biz:credit-limit` · Credit limit
- **Parts:** limit per customer, usage bar, rule when over (chặn, xin duyệt), history.
- **States:** under, near (80%), over.
- **Looks:** a bar with the limit marker.
- **Data:** in `{limit, used, rule}`; out `biz:limit-change`.

### `biz:stock-list` · Stock list
- **Parts:** location filter, search, table (code, name, unit, on hand, alert level, cost, value), low-stock filter, actions (nhập, kiểm kê, xuất Excel).
- **States:** normal, low, out, negative (error).
- **Looks:** on hand under alert level shows a warning chip; uses `appui:data-grid`.
- **Data:** in `{items}`.

### `biz:goods-receipt` · Goods receipt
- **Parts:** supplier, document number, scan or search items, lines (qty, unit cost, lot or expiry), totals, attach supplier invoice, confirm.
- **States:** draft, received, partly received.
- **Looks:** scanning adds a line or increases quantity with a short sound.
- **Data:** out `biz:goods-received {...}`.

### `biz:stock-count` · Stock count
- **Parts:** count session, item list by location, counted quantity input, difference column, adjust and approve.
- **States:** counting, reviewing differences, adjusted. Variants: phone (scan and type), desktop (review).
- **Looks:** differences sorted by value; big differences flagged.
- **Data:** out `biz:count-submit`, `biz:stock-adjust`.

### `biz:item-merge` · Merge duplicates
- **Parts:** suggested groups of similar names, pick the main item, preview of merged stock and history, merge.
- **States:** suggestions, no duplicates found, merged (undo available).
- **Looks:** each group as a card with the names side by side.
- **Data:** in `{groups}`; out `biz:items-merge {keepId, mergeIds}`.

### `biz:excel-import` · Excel import
- **Parts:** download template, upload, column mapping (file column to field, auto-matched by name), preview with row errors, import.
- **States:** uploaded, mapping, errors found, importing, done with summary.
- **Looks:** uses `appui:stepper` for the four steps; error rows highlighted with the reason.
- **Data:** out `biz:import {entity, rows, mapping}`.

### `biz:customer-profile` · Customer profile
- **Parts:** phone lookup, name, tags, points and tier, purchase history, debts, notes, last visit.
- **States:** new customer (quick create from the phone number), returning, VIP.
- **Looks:** header with name and key numbers; tabs for history, debts, notes.
- **Data:** in `{partner}`; out `biz:partner-update`.

### `biz:approval-request` · Approval request
- **Parts:** type (chi tiền, giảm giá, vượt hạn mức, huỷ đơn), amount, reason, attachment, approver, comment trail, decision.
- **States:** draft, waiting, approved, rejected, expired.
- **Looks:** a thread with the decision at the top.
- **Data:** out `biz:approval-request`, in decisions from EzyPlatform.

### `biz:roles-permissions` · Roles
- **Parts:** role list (chủ, quản lý, thu ngân, kho, kế toán), permission matrix by area and action, staff assignment.
- **States:** default roles, custom role.
- **Looks:** a matrix of checkboxes grouped by area.
- **Data:** in `{roles, permissions}`; out `biz:role-change`.

### `biz:audit-log` · Audit log
- **Parts:** filters (who, what, when), rows (time, staff, action, object, before → after, reason).
- **States:** normal, filtered, empty.
- **Looks:** read-only; changed values shown as old struck and new bold.
- **Data:** in `{entries}`.

### `biz:tax-calendar` · Tax calendar
- **Parts:** year view of periods, deadline list (what, period, due date, state), household ledger link, reminders.
- **States:** upcoming, due soon, done, overdue.
- **Looks:** a list grouped by month with status tags.
- **Data:** in `{obligations}`; out `biz:obligation-done`.
