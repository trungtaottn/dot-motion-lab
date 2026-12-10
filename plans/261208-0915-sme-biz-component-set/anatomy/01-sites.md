# Groups 1 and 2: website sections (30)

All sections sit in layout L1 (`biz:layout-site`), take the business's brand
taste, and render from a content object (`in`). Static sections send no events
unless listed. Back to [index](index.md).

## Group 1: SME website sections (16)

### `biz:hero-open-now` · Hero with live status
- **Parts:** shop name or logo, one-line promise, live status pill ("Đang mở · đến 22:00" or "Mở lại 7:00 sáng mai"), primary CTA, secondary CTA, visual (photo, illustration or type only), optional signature moment from the taste.
- **States:** open, closing soon (under 1 hour), closed, holiday hours. Variants: photo, illustration, type-only.
- **Looks:** full-width first screen; status updates each minute from the hours data; on phone the CTA also appears in the sticky bar.
- **Data:** in `{name, promise, hours, holidays, cta, media}`; out `biz:cta {action}`.

### `biz:menu-list` · Menu or price list
- **Parts:** category heading, item rows (name, short note, sizes with prices, tags such as "mới", "bán chạy", "cay"), dotted leader to price, footnote (prices include VAT or not).
- **States:** normal, item sold out (struck, muted). Variants: 1, 2 or 3 columns; with small photos.
- **Looks:** typographic like a printed menu; on phone one column with sticky category names.
- **Data:** in `{categories:[{name, items:[{name, note, prices, tags, soldOut}]}]}`.

### `biz:menu-tabs` · Menu with category tabs
- **Parts:** horizontal scrolling tabs, item cards (photo, name, price, "Thêm" button when ordering is on).
- **States:** tab active, empty category. Variants: grid, list.
- **Looks:** tabs stick under the header while scrolling; tapping a tab scrolls to its section.
- **Data:** same shape as `menu-list`; out `biz:item-add {itemId}` when ordering is on.

### `biz:service-list` · Service list
- **Parts:** category chips, service rows (name, duration, "từ" price, short description), "Đặt" button per row.
- **States:** normal, unavailable. Variants: grid, list.
- **Looks:** like Fresha's service list; one tap on "Đặt" starts the booking flow with that service.
- **Data:** in `{services:[{id, name, minutes, priceFrom, category}]}`; out `biz:book-start {serviceId}`.

### `biz:hours-location` · Hours and location
- **Parts:** week hours table with today highlighted, holiday hours list, address, embedded map or static map image, "Chỉ đường" button, phone and Zalo.
- **States:** open now, closed now. Variants: one branch, many branches (tabs per branch).
- **Looks:** two columns on desktop (hours left, map right), stacked on phone.
- **Data:** in `{hours, holidays, address, geo, phone}`.

### `biz:branch-finder` · Branch finder
- **Parts:** search box (province or district), branch list (name, address, open state, distance), map with pins, selected branch card.
- **States:** no location permission, location found, no results.
- **Looks:** list left and map right on desktop; on phone list first with a "Bản đồ" toggle.
- **Data:** in `{branches:[...]}`; out `biz:branch-select {branchId}`.

### `biz:gallery-space` · Space gallery
- **Parts:** image grid or carousel, captions, before/after slider for spa and salon.
- **States:** loading (blurred placeholders), full-screen view. Variants: carousel, masonry, before/after.
- **Looks:** before/after uses a draggable divider; full-screen view swipes on phone.
- **Data:** in `{images:[{src, alt, caption, pair}]}`.

### `biz:reviews-local` · Reviews
- **Parts:** average rating and count with source (Google, Facebook), review cards (name, stars, text, photo, date), "Xem thêm trên Google" link.
- **States:** none yet (hide section), few, many. Variants: strip (horizontal scroll), grid.
- **Looks:** stars drawn in CSS; long reviews clamp to 4 lines with "Xem thêm".
- **Data:** in `{rating, count, source, reviews:[...]}`.

### `biz:promo-voucher` · Promotion
- **Parts:** offer headline, conditions, voucher code with copy, expiry countdown, CTA.
- **States:** active, ending soon, expired (hide or muted). Variants: banner, card.
- **Looks:** ticket-shaped card with a notch; copy shows a short "Đã sao chép".
- **Data:** in `{title, terms, code, endsAt}`; out `biz:voucher-copy {code}`.

### `biz:loyalty-teaser` · Loyalty teaser
- **Parts:** tier ladder (Đồng, Bạc, Vàng), what each tier gets, "Tham gia qua Zalo" button.
- **States:** normal. Variants: 2–4 tiers.
- **Looks:** horizontal steps with the benefit under each.
- **Data:** in `{tiers:[{name, threshold, perks}]}`; out `biz:loyalty-join`.

### `biz:contact-channels` · Contact channels
- **Parts:** buttons for call, Zalo, Messenger, email, map; optional short form.
- **States:** normal. Variants: row, grid, floating bar on phone.
- **Looks:** large icon buttons, labels in Vietnamese.
- **Data:** in `{phone, zalo, messenger, email, map}`; out `biz:contact {channel}`.

### `biz:sticky-action-bar` · Mobile action bar
- **Parts:** 2–4 actions (call, Zalo, book or order, directions), safe-area padding.
- **States:** visible, hidden while the keyboard is open or the footer is in view.
- **Looks:** fixed bottom bar on phone only, the main action filled, others outline.
- **Data:** in `{actions:[...]}`; out `biz:cta {action}`.

### `biz:team-staff` · Staff or specialists
- **Parts:** photo, name, role, skills chips, "Đặt với người này" button.
- **States:** available, day off. Variants: grid, carousel.
- **Looks:** round or rounded-square photos depending on the taste.
- **Data:** in `{staff:[{id, name, role, skills, photo}]}`; out `biz:book-start {staffId}`.

### `biz:story-owner` · Owner's story
- **Parts:** owner photo, short story (3–5 sentences), founding year, signature or handwritten name.
- **States:** normal. Variants: photo left, photo full-width.
- **Looks:** the place for the taste's signature moment on an SME site.
- **Data:** in `{photo, story, year, name}`.

### `biz:faq-local` · Local FAQ
- **Parts:** question rows with expand, answers, "Hỏi qua Zalo" at the end.
- **States:** collapsed, expanded.
- **Looks:** accordion; one open at a time on phone.
- **Data:** in `{items:[{q, a}]}`.

### `biz:footer-local` · Local footer
- **Parts:** business name, registration and tax code line, address, hours summary, social links, map link.
- **States:** normal. Variants: one branch, many branches.
- **Looks:** compact, legal info in small but readable text (14 px minimum).
- **Data:** in `{name, taxId, regNo, address, hours, links}`.

## Group 2: Biz (B2B) website sections (14)

### `biz:hero-capability` · Capability hero
- **Parts:** what we make or do, for whom, one key number (capacity, years, clients), RFQ CTA, factory photo or product shot.
- **States:** normal. Variants: factory photo, product shot, video loop.
- **Looks:** sober and confident; number set large; CTA "Yêu cầu báo giá".
- **Data:** in `{title, audience, stat, media}`; out `biz:cta {action:'rfq'}`.

### `biz:capability-grid` · Capabilities
- **Parts:** process cards (name, machines, tolerance or quality, capacity per month), icon or photo.
- **States:** normal. Variants: grid, table.
- **Looks:** cards with a spec line in mono numbers.
- **Data:** in `{items:[{name, machines, capacity, note}]}`.

### `biz:product-catalog-b2b` · B2B product catalog
- **Parts:** family filter, product cards (photo, code, key specs, MOQ), "Yêu cầu giá" instead of buy.
- **States:** filtered, empty filter result. Variants: grid, spec table.
- **Looks:** no prices by default; adding products builds an RFQ list.
- **Data:** in `{families, products}`; out `biz:rfq-add {productId}`.

### `biz:spec-sheet` · Spec sheet
- **Parts:** product header, spec table (property, value, unit, standard), drawings or photos, download PDF.
- **States:** normal.
- **Looks:** dense table, zebra rows, units aligned.
- **Data:** in `{product, specs:[...], files}`.

### `biz:factory-tour` · Factory and facilities
- **Parts:** facts row (area, lines, staff), photo or video gallery, captions per area.
- **States:** normal. Variants: gallery, video.
- **Looks:** large images, short captions.
- **Data:** in `{facts, media}`.

### `biz:certifications` · Certifications
- **Parts:** certificate cards (logo, name, number, issuer, valid until), view PDF.
- **States:** valid, expiring soon, expired (hidden by default).
- **Looks:** a strip of logos that expands to cards.
- **Data:** in `{certs:[...]}`.

### `biz:clients-projects` · Clients and projects
- **Parts:** client logo wall, project cards (photo, client, scope, location, year).
- **States:** normal. Variants: logos, cases.
- **Looks:** logos in grey that colour on hover; case cards with year as a mono label.
- **Data:** in `{clients, projects}`.

### `biz:process-steps-b2b` · How we work
- **Parts:** numbered steps (inquiry, sample, quote, production, delivery), lead time per step.
- **States:** normal. Variants: horizontal, vertical.
- **Looks:** a timeline with days per step.
- **Data:** in `{steps:[{name, days, note}]}`.

### `biz:rfq-form` · Request for quote
- **Parts:** product list (from the catalog or free text), quantity and unit, spec or drawing upload, needed-by date, company block (`biz:tax-id-field`, contact, `biz:phone-field`), submit, confirmation.
- **States:** empty, filling, invalid, sending, sent. Variants: short (5 fields), full.
- **Looks:** two columns on desktop, one on phone; tax code fills the company.
- **Data:** out `biz:rfq-submit {items, files, company, contact, neededBy}`.

### `biz:dealer-locator` · Dealer and agent locator
- **Parts:** province select, dealer list (name, address, phone, type), map.
- **States:** no dealer in province (show the nearest and the hotline).
- **Looks:** like `branch-finder` with dealer types as chips.
- **Data:** in `{dealers}`; out `biz:dealer-select`.

### `biz:become-dealer` · Become a dealer
- **Parts:** benefits list, conditions, application form (company, area, current brands), submit.
- **States:** filling, sent.
- **Looks:** benefits left, form right.
- **Data:** out `biz:dealer-apply {...}`.

### `biz:export-markets` · Export markets
- **Parts:** world map with market dots, market list, incoterms and languages, export contact.
- **States:** normal.
- **Looks:** dot map in the library's dot style where the taste allows.
- **Data:** in `{markets, incoterms, languages}`.

### `biz:company-facts` · Company facts
- **Parts:** facts grid (founded, staff, area, charter capital, tax code, legal name).
- **States:** normal.
- **Looks:** number-led cards.
- **Data:** in `{facts}`.

### `biz:careers-factory` · Hiring
- **Parts:** job cards (title, shift, pay range, location), benefits, "Ứng tuyển qua Zalo" or short form.
- **States:** open jobs, no openings.
- **Looks:** simple list; pay range visible.
- **Data:** in `{jobs}`; out `biz:job-apply {jobId}`.
