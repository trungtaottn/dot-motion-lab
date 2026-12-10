# Group 0: Vietnamese business foundations (12)

Small parts that every other group uses. Each is one JS function or one small
element plus its CSS. Back to [index](index.md).

### `biz:money-vnd` · VND amount
- **Parts:** number, currency sign `₫`, optional sign (+/−), optional caption ("còn nợ", "đã trả").
- **States:** normal, negative, due (warning colour from status tag), paid (muted, struck for cancelled). Variants: inline, large (owner cards, 28 px+), tabular (right-aligned, fixed-width digits), short (`1,25 tr`, `12 tỷ`).
- **Looks:** `1.250.000 ₫`, dot as thousands separator, no decimals. Large variant puts `₫` smaller and raised.
- **Data:** in `{amount, mode}`; also a plain function `formatVND(n, mode)` other items call.
- **Layout:** used inside every layout.

### `biz:money-words` · Amount in words
- **Parts:** one text line, capitalised first letter, ending "đồng" or "đồng chẵn".
- **States:** normal; zero shows "Không đồng".
- **Looks:** "Một triệu hai trăm năm mươi nghìn đồng" in italic under the total on invoices and receipts.
- **Data:** in `{amount}`; function `vndWords(n)` handles "linh/lẻ", "mốt", "lăm", "tư" correctly.
- **Layout:** L7, L8.

### `biz:tax-id-field` · Tax code field
- **Parts:** label, input (10 or 13 digits with dash), lookup button, result card (company name, address, status), clear.
- **States:** empty, typing, invalid format, looking up, found, not found, closed or suspended business (warning). Variants: company, personal.
- **Looks:** typing a valid code shows a result card below that fills the buyer name and address fields with one tap.
- **Data:** in `{value}`; out `biz:taxid-lookup {taxId}`; EzyPlatform answers by setting `el.result = {name, address, status}`.
- **Layout:** L3, L6, documents.

### `biz:address-2level` · Address field
- **Parts:** province or city select, ward or commune select (filtered by province), street and house number input, optional map pin.
- **States:** empty, province chosen, complete, invalid. Variants: full (three fields), compact (one line with autocomplete).
- **Looks:** two selects side by side on desktop, stacked on phone; the ward list searches as you type.
- **Data:** in `{province, ward, street}`; ships the two-level unit list as a JSON file; out `biz:address-change`.
- **Layout:** L3, L6.

### `biz:phone-field` · Phone field
- **Parts:** input with `tel` keyboard, format mask `0912 345 678`, Zalo badge, call and Zalo buttons in read mode.
- **States:** empty, invalid, valid, valid with Zalo. Variants: edit, read.
- **Looks:** in read mode the number shows with two round buttons, call and Zalo.
- **Data:** in `{value, hasZalo}`; out `biz:phone-change`.
- **Layout:** everywhere.

### `biz:vietqr` · VietQR block
- **Parts:** QR code (drawn in JS from the VietQR payload), bank logo and name, account number with copy, account name, amount, transfer note with copy, "Tôi đã chuyển khoản" button, paid state.
- **States:** waiting, checking, paid (big check and matched amount), expired. Variants: card (phone page), inline (inside a document), print (black and white, on A4 and thermal).
- **Looks:** a white card with the QR centred, amount large under it, two copy rows; when paid the QR fades and a check draws in.
- **Data:** in `{bank, account, name, amount, note}`; out `biz:transfer-claimed`; EzyPlatform sets `el.status = 'paid'`.
- **Layout:** L2, L3, L5, L7, L8.

### `biz:zalo-share` · Zalo send
- **Parts:** button "Gửi qua Zalo", preview card (title, amount, short line, brand thumbnail) as the customer sees it in chat.
- **States:** idle, sent, failed. Variants: button only, button with preview.
- **Looks:** blue Zalo-style button; the preview shows exactly what lands in the customer's chat.
- **Data:** in `{url, title, summary, image}`; out `biz:share {channel:'zalo', url}`; opens the Zalo share link.
- **Layout:** documents, booking, ordering.

### `biz:status-tag` · Business status tag
- **Parts:** dot or icon, label.
- **States:** draft, awaiting, paid, partly paid, overdue, approved, rejected, cancelled, done. Variants: soft (tinted background), solid.
- **Looks:** a small pill; colour always paired with an icon and text, never colour alone.
- **Data:** in `{status}`; one map from status to label, colour token and icon, shared by all items.
- **Layout:** everywhere.

### `biz:date-vn` · Date and period
- **Parts:** date text, relative label, period chip.
- **States:** today, yesterday, past, future, overdue. Variants: date (`08/12/2026`), relative ("Hôm nay", "3 ngày trước"), period ("Tháng 12/2026", "Quý 4/2026").
- **Looks:** relative label first, exact date in a tooltip or second line.
- **Data:** in `{date, mode}`; function `formatDateVN(d, mode)`.
- **Layout:** everywhere.

### `biz:thermal-58-80` · Thermal print layout
- **Parts:** print stylesheet, page width rules for 58 and 80 mm, line rules (dashed separators), barcode or QR slot.
- **States:** 58 mm, 80 mm. Variants: receipt, kitchen ticket, shift report.
- **Looks:** black on white, no images except logo and QR, total in double size.
- **Data:** none; it is CSS plus a `printThermal(el, width)` helper.
- **Layout:** L8.

### `biz:a4-doc` · A4 document frame
- **Parts:** `@page` rules, margins, header and footer repeat, page number, table header repeat, "Bản sao" watermark option.
- **States:** screen preview, print. Variants: portrait, landscape.
- **Looks:** on screen a white sheet with shadow on a grey desk; in print exactly A4.
- **Data:** none; CSS plus `printA4(el)` helper.
- **Layout:** L7.

### `biz:taste-work` · Work-screen taste
- **Parts:** `taste/work/tokens.css`, `taste.md` rules, high-contrast and night variants.
- **States:** light, dark (night shift), high-contrast (bright light).
- **Looks:** neutral ground, one action colour, tabular digits, 16 px body, 56 px touch targets on counter screens, no decorative motion.
- **Data:** none.
- **Layout:** L4, L5, L6, field screens.
