# Groups 3, 4 and 5: customer surfaces (31)

What the business's own customers touch: ordering, booking and the documents
they receive. Phone first, no login, brand taste of the business. Back to
[index](index.md).

## Group 3: Ordering (10)

### `biz:qr-table-menu` · QR table menu
- **Parts:** shop header with table number, `biz:menu-tabs`, floating cart button with count and total, "Gọi nhân viên" button.
- **States:** open, kitchen closed (view only), item sold out.
- **Looks:** opened by scanning a table QR; the table number stays visible at the top.
- **Data:** in `{shop, table, menu}`; out `biz:call-staff {table}`, `biz:item-add`.
- **Layout:** L1 (phone).

### `biz:item-options` · Item options
- **Parts:** item photo and name, option groups (size, sugar, ice, toppings) as radio or checkbox chips with price deltas, note field, quantity stepper, "Thêm · 45.000 ₫" button.
- **States:** required option missing (button disabled with hint), max toppings reached.
- **Looks:** bottom sheet on phone, side panel on tablet; the button total updates live.
- **Data:** in `{item, optionGroups}`; out `biz:item-add {itemId, options, note, qty, price}`.
- **Layout:** sheet over L1 or L5.

### `biz:cart-drawer` · Cart
- **Parts:** line rows (name, options, qty stepper, price, remove), note to shop, subtotal, fees, total, checkout button.
- **States:** empty (with "Xem menu"), has items, item became unavailable.
- **Looks:** drawer from the bottom on phone; swipe a line to remove with undo.
- **Data:** in `{lines}`; out `biz:cart-change`, `biz:checkout-start`.
- **Layout:** sheet over L1.

### `biz:order-checkout-vn` · Checkout
- **Parts:** mode switch (giao hàng, lấy tại quán, ăn tại chỗ), name, `biz:phone-field`, `biz:address-2level` (delivery only), time (now or `biz:preorder-slot`), payment (COD, `biz:vietqr`), order summary, place order.
- **States:** filling, invalid, placing, placed, failed.
- **Looks:** one screen, sections fold as they are completed; the total and "Đặt hàng" stay fixed at the bottom.
- **Data:** out `biz:order-place {customer, mode, address, time, payment, lines}`.
- **Layout:** L3.

### `biz:order-status-track` · Order status
- **Parts:** order code, status steps (đã nhận, đang làm, đang giao, hoàn tất), estimated time, shipper contact, order lines, "Gọi quán".
- **States:** each step, cancelled, delayed.
- **Looks:** a vertical timeline with the current step pulsing gently.
- **Data:** in `{order, status, eta}`; EzyPlatform updates `el.data` when status changes.
- **Layout:** L2.

### `biz:preorder-slot` · Pre-order time slot
- **Parts:** day chips (hôm nay, ngày mai), time slot chips in 15 or 30 minutes, full slots greyed.
- **States:** no slot left today.
- **Looks:** two rows of chips.
- **Data:** in `{slots}`; out `biz:slot-select`.
- **Layout:** inside L3.

### `biz:product-detail-shop` · Product detail
- **Parts:** image gallery, name, price, variant chips (colour, size), stock state, description, "Đặt qua Zalo" and "Thêm vào giỏ".
- **States:** in stock, low stock ("Còn 3"), out of stock (notify me).
- **Looks:** image first, sticky buy bar at the bottom on phone.
- **Data:** in `{product, variants, stock}`; out `biz:item-add`, `biz:share`.
- **Layout:** L1.

### `biz:wholesale-price-tiers` · Price by quantity
- **Parts:** tier table (from quantity, unit price, saving), current tier highlight, customer group label.
- **States:** retail, wholesale group, dealer group.
- **Looks:** the row matching the quantity in the cart is highlighted.
- **Data:** in `{tiers, group, qty}`.
- **Layout:** inside product detail and quotes.

### `biz:zalo-order-message` · Order via Zalo
- **Parts:** order text preview (items, total, name, phone, address), edit, "Mở Zalo".
- **States:** draft, sent.
- **Looks:** a chat-bubble preview of the message.
- **Data:** in `{lines, customer}`; out `biz:share {channel:'zalo'}`.
- **Layout:** sheet over L1.

### `biz:reorder-last` · Reorder
- **Parts:** last orders list (date, items summary, total), "Đặt lại" button.
- **States:** none yet (hidden), items changed price (note).
- **Looks:** cards with the first two items named and "+3 món".
- **Data:** in `{orders}`; out `biz:reorder {orderId}`.
- **Layout:** L1 or L2.

## Group 4: Booking (9)

All steps live in layout L3 (`biz:layout-flow`), following the Fresha flow.

### `biz:booking-shop-card` · Shop header
- **Parts:** cover photo, name, rating, open state, address, "Đặt lịch".
- **States:** open, closed (still bookable for later).
- **Looks:** cover image with the name overlaid on scroll.
- **Data:** in `{shop}`; out `biz:book-start`.

### `biz:service-picker` · Service picker
- **Parts:** category chips, service rows with duration and "từ" price, add button, selected count and total bar.
- **States:** none selected (next disabled), selected.
- **Looks:** selected rows show a check; total and "Tiếp tục" at the bottom.
- **Data:** in `{services}`; out `biz:services-select {ids}`.

### `biz:staff-picker` · Staff picker
- **Parts:** "Bất kỳ ai" option, staff cards (photo, name, rating, next free time).
- **States:** staff unavailable on chosen day.
- **Looks:** horizontal cards; "Bất kỳ ai" first and preselected.
- **Data:** in `{staff}`; out `biz:staff-select`.

### `biz:slot-picker` · Date and time slots
- **Parts:** date strip (7–14 days), time chips, full slots greyed, "Báo khi có chỗ" link.
- **States:** loading slots, no slots that day, slot just taken (error and refresh).
- **Looks:** today preselected; tapping a date loads its slots below.
- **Data:** in `{days, slots}`; out `biz:slot-select {start, staffId}`.

### `biz:room-calendar` · Room and stay calendar
- **Parts:** month calendar with check-in and check-out range, room type cards (photo, beds, price per night), guests stepper, nights and total.
- **States:** dates unavailable, minimum stay not met.
- **Looks:** reuses `appui:date-picker-range`; prices per night under each date.
- **Data:** in `{rooms, availability}`; out `biz:stay-select {roomId, from, to, guests}`.

### `biz:booking-review` · Review and deposit
- **Parts:** shop line, date and time, services with prices, staff, total, cancellation rule, deposit amount with `biz:vietqr`, note, confirm.
- **States:** no deposit needed, deposit pending, deposit received.
- **Looks:** a summary card; the rule is written in one plain sentence.
- **Data:** out `biz:booking-confirm {...}`.

### `biz:booking-confirmed` · Confirmed moment
- **Parts:** full-screen confirmation, check animation, date and time large, "Xem lịch hẹn".
- **States:** confirmed, pending shop approval.
- **Looks:** the one motion moment in the flow (respects reduced motion).
- **Data:** in `{booking}`.

### `biz:booking-detail` · Booking detail
- **Parts:** status tag, date and time, services, staff, address, actions (add to calendar, directions, message via Zalo, đổi lịch, huỷ).
- **States:** upcoming, today, done, cancelled, no-show.
- **Looks:** action list with icons like Fresha's detail screen.
- **Data:** in `{booking}`; out `biz:booking-reschedule`, `biz:booking-cancel {reason}`.

### `biz:reminder-message` · Reminder message
- **Parts:** message text template (Zalo or SMS), link preview, landing that opens `booking-detail`.
- **States:** day before, 2 hours before.
- **Looks:** short text with the time in bold and one link.
- **Data:** in `{booking, template}`.

## Group 5: Customer documents (12)

Every document has two faces: the phone page in L2 (`biz:layout-client-view`)
and the printout in L7 (A4) or L8 (thermal). They share one data object.

### `biz:doc-client-view` · Client view frame
- **Parts:** brand header (logo, business name), sentence headline with amount ("Quán Mộc gửi bạn yêu cầu thanh toán 1.250.000 ₫"), due date and `biz:status-tag`, document preview (the A4 face scaled), download PDF, primary action, soft secondary action, contact row.
- **States:** awaiting, done, expired, cancelled.
- **Looks:** the shared shell seen on Mercury, Square, PayPal; primary action fixed at the bottom on phone.
- **Data:** in `{business, customer, doc, actions}`; out `biz:doc-action {action}`.

### `biz:quote` · Quote
- **Parts:** intro block (optional "Về chúng tôi" with photo), lines table (item, spec, qty, unit, unit price, amount), discount, VAT, total, `biz:money-words`, validity date, terms, actions "Chấp nhận báo giá" and "Đề nghị chỉnh sửa".
- **States:** draft, sent, viewed, accepted, changes requested, expired. Variants: simple, with intro and photos, with milestones.
- **Looks:** phone: total on top, lines as cards; A4: classic quote with letterhead and signature boxes.
- **Data:** in `{quote}`; out `biz:quote-accept`, `biz:quote-change {note}`.

### `biz:order-confirmation` · Order confirmation
- **Parts:** order code, lines, delivery date and address, payment terms, total, "Xác nhận".
- **States:** awaiting confirmation, confirmed.
- **Looks:** like the quote but with delivery as the headline.
- **Data:** out `biz:order-confirm`.

### `biz:payment-request` · Payment request
- **Parts:** amount headline, reason line, due date, `biz:vietqr`, "Tôi đã chuyển khoản", paid state.
- **States:** awaiting, claimed, paid, overdue. Variants: one-off, deposit, installment n of m.
- **Looks:** the QR is the hero; after payment the page turns into a receipt.
- **Data:** in `{request}`; out `biz:transfer-claimed`.

### `biz:invoice-view` · Invoice view
- **Parts:** invoice number and symbol, seller and buyer blocks, lines, VAT rates, totals, lookup code and link, download PDF and XML.
- **States:** issued, adjusted, replaced, cancelled. Variants: VAT invoice, sales invoice.
- **Looks:** the legal layout on A4; on phone the totals and lookup code first.
- **Data:** in `{invoice}`; issuing itself happens in EzyPlatform.

### `biz:receipt` · Receipt
- **Parts:** shop header, receipt number, time, cashier, lines, totals, payment method, change, thank-you line, QR to review or reorder.
- **States:** paid, refunded. Variants: thermal (58, 80 mm), phone.
- **Looks:** thermal: narrow strip; phone: the same content as a card.
- **Data:** in `{receipt}`.

### `biz:delivery-note` · Delivery note
- **Parts:** note number, order link, items and quantities delivered, receiver name, signature pad, photo proof.
- **States:** to deliver, delivered, partly delivered, refused.
- **Looks:** on the driver's phone the signature pad fills the width.
- **Data:** out `biz:delivered {signature, photo, items}`.

### `biz:debt-statement` · Debt statement
- **Parts:** period, opening balance, rows (date, document, increase, decrease, balance), closing balance, "Xác nhận đúng" and "Có sai lệch".
- **States:** sent, confirmed, disputed. Variants: monthly, by date range.
- **Looks:** dense table on A4; on phone the closing balance first and rows as a list.
- **Data:** in `{statement}`; out `biz:statement-confirm`, `biz:statement-dispute {note}`.

### `biz:payment-reminder` · Payment reminder
- **Parts:** message text by tone, amount and days overdue, link to `biz:payment-request`.
- **States:** gentle (1–7 days), firm (8–30 days), final (30+ days).
- **Looks:** short, polite Vietnamese text; the owner sees the three tones before sending.
- **Data:** in `{debt, tone}`; out `biz:share`.

### `biz:contract-accept` · Contract acceptance
- **Parts:** contract summary, full terms (collapsible), accept checkbox, name, date, signature or OTP (`appui:otp-code`).
- **States:** awaiting, signed, declined.
- **Looks:** summary first, terms below; accept button enabled only after the checkbox.
- **Data:** out `biz:contract-sign {name, signature}`.

### `biz:milestone-schedule` · Milestone payments
- **Parts:** milestone rows (name, due date, amount, state), deposit row, progress bar, pay button on the current milestone.
- **States:** per row: upcoming, due, paid, overdue.
- **Looks:** like Contra's milestone list.
- **Data:** in `{milestones}`; out `biz:milestone-pay {id}`.

### `biz:price-list-doc` · Price list
- **Parts:** cover (brand, valid from), category sections, product rows (code, name, unit, price by tier), notes.
- **States:** current, outdated (watermark).
- **Looks:** A4 multi-page with repeated header; phone version with search.
- **Data:** in `{priceList}`.
