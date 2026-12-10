# Research: what changed for Vietnamese small businesses in 2026

Date: 2026-12-10 · Status: research only, no direction chosen, nothing implemented.
Follows [261208-0859-research-sme-biz-directions.md](261208-0859-research-sme-biz-directions.md) (directions D1–D4).

## Summary

Three rule changes in 2026 give household businesses and small shops new
reasons to put something in front of customers: tax by declaration, e-invoices
above a revenue threshold, and payment accounts that show the business name.
They make D2 (customer-facing documents) more concrete, and they also mark its
limit: the legal invoice belongs to certified e-invoice and POS software, so a
page from this library must never present itself as an invoice.

## What changed

| Change | Confidence | Source |
|---|---|---|
| Decree 141/2026 raised the annual revenue below which a household business owes no VAT or personal income tax from 500 million to 1 billion VND, applied from 2026-01-01 | Government portal | [full text, xaydungchinhsach.chinhphu.vn](https://xaydungchinhsach.chinhphu.vn/toan-van-nghi-dinh-so-141-2026-nd-cp-nang-nguong-doanh-thu-khong-phai-chiu-thue-len-1-ty-dong-119260504154326455.htm), [baochinhphu.vn](https://baochinhphu.vn/chinh-thuc-nang-nguong-chiu-thue-voi-ho-kinh-doanh-len-01-ty-dong-nam-ap-dung-tu-1-1-2026-102260429185517215.htm) |
| Presumptive (lump-sum) tax gave way to declaration | Government news | [baochinhphu.vn](https://baochinhphu.vn/tu-thue-khoan-sang-ke-khai-co-hoi-lon-cho-ho-kinh-doanh-102261013162401901.htm) |
| Above the threshold, e-invoices with a tax authority code or from connected cash registers are mandatory | Secondary; "from 1 billion" and "over 1 billion" both appear | [luatvietnam.vn](https://luatvietnam.vn/tin-van-ban-moi/ho-kinh-doanh-co-doanh-thu-tu-1-ty-dong-tro-len-bat-buoc-su-dung-hoa-don-dien-tu-186-107471-article.html), [einvoice.vn](https://einvoice.vn/tin-tuc/nghi-dinh-68-hkd-doanh-thu-tu-1-ty-dong-phai-dung-hoa-don-dien-tu) (vendor) |
| Business payment accounts in the business name, and QR payments showing the correct account number and holder | Press and vendor only; dates and circular numbers not checked against the originals | [vnpay.vn](https://vnpay.vn), [lsvn.vn](https://lsvn.vn), [thoibaonganhang.vn](https://thoibaonganhang.vn) |

About 2.56 million households and individuals fall under the 1 billion
threshold, according to the tax authority figure quoted on the government
portal. Most very small shops therefore have no e-invoice duty.

## Competitors and channels

- Sales software (KiotViet, Sapo, MISA eShop) bundles e-invoices, and Sapo
  sells website and AI text features. Prices quoted by comparison blogs conflict;
  no true permanent free tier was found. Source: vendor and comparison pages
  such as [misaeshop.vn](https://www.misaeshop.vn/25507/phan-mem-quan-ly-ban-hang-online/)
  (vendor) and [phuctdigital.com](https://phuctdigital.com/gia-phan-mem-quan-ly-ban-hang/).
- Nothing found confirms that any of the three generates a website or a Zalo
  Mini App with AI. Not found is not the same as absent; check the products.
- Zalo Mini App agencies advertise no platform fee, setup from about 5–8
  million VND, custom work far higher, and a review of a few working days.
  Vendor claims, for example [minidev.vn](https://minidev.vn) and
  [bytesoft.vn](https://bytesoft.vn).

## What this means for the directions

- **D2 gets sharper.** The useful surfaces are the ones around the legal
  invoice: quote, order confirmation, price list, debt statement, payment
  request with VietQR showing the registered business account name. Each needs
  a visible note that it is not a tax invoice.
- **D2 must not do** tax calculation, invoice numbering or anything that looks
  like a certified e-invoice. That is regulated and already bundled by POS
  vendors.
- **D1 is unchanged.** Presence pages remain low-risk and run on what exists.
- **Zalo Mini App stays out for now.** It needs its own framework and review,
  while the lab ships plain CSS and JavaScript. A normal page shared in Zalo and
  opened from a QR code covers the first test.
- **A threshold explainer** ("do I need e-invoices?") is tempting, but the rules
  changed twice within 2026. Do not hardcode tax rules into a library block.

## Cheapest test (unchanged, one detail added)

One shop and one B2B workshop: a presence page, a quote and a payment request
with a VietQR placeholder filled from the business's own data, built with
`i-design` and checked with lint. Judge with the owner of that business, not
only with lint.

## Unresolved questions

1. Who is the end customer: your clients (agency work), your own products, or
   internal demos for the agent?
2. Does "Biz" mean B2B companies, or larger SMEs in general?
3. Is there a real business that can judge the first test?
