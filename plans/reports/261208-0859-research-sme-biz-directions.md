# Research: where Dot Motion Lab could go for SME and Biz

Date: 2026-12-08 · Status: exploration, no direction chosen yet

## Question

The repo has no direction yet for SME and business work. The earlier doc
("SME cần gì, mảnh lego nào, agent ghép ra sao") picked one answer, back-office
job blocks for cafés and distributors, without first asking what *kind* of
thing the agent should make for these customers. This report widens the
question before any plan.

## What the library is good at today (measured)

- 731 catalog items: 305 effects, 191 patterns, 48 landing blocks, 41 app-ui
  pieces, 27 templates (including MES and SaaS admin), 27 flows, 22 planned
  groups (Print & PDF, Calendar & booking, Payment & checkout, Admin &
  permissions, Advanced dashboards are all still "planned").
- Proven pipeline for **pages**: taste profiles, composition grammar, `dml.py`
  search/get/lint/shots, two demo pages that pass lint, the `i-design` skill.
- Not proven: dense work screens (POS, back office). No taste or grammar rules
  for them; the three tastes are tuned for landing pages.
- The owner's own edge: hands-on WMS and MES rollouts.

## What the market evidence says

| Finding | Source | What it suggests |
|---|---|---|
| 69% of Vietnamese SMEs stop at basic tools (email, accounting software); 16% use ERP/CRM at a medium level; 10% are fully digital | VINASME and the Ministry of Science and Technology survey, May–June 2025, cited by quanlynhanuoc.vn | Most SMEs are not ready for a full operations app; the entry point is small and visible |
| 62% lack a digital budget, 54% have no IT staff, over 75% cannot tell the return on tech spend | Same articles, World Bank survey cited | Whatever is built must show value on day one and need no IT person |
| Businesses treat their website as a long-term digital asset; landing pages are the standard tool for ads; international builders lack Vietnamese and price in USD | Tiền Phong, MISA AMIS (vendor) | Presence pages in Vietnamese are a steady, low-risk need |
| Zalo Mini Apps run without install, open from a QR code, and are used for loyalty points, mini-games and sales; Sapo already sells loyalty mini apps | Brands Vietnam, Sapo (vendor) | Customer-facing surfaces live inside Zalo and behind a QR code, on a phone |
| What SMBs build with AI app builders: CRMs, dashboards, inventory tools, client portals; these tools are good for prototypes and weak for production | Softr, Teamvoy, Zite reviews (vendor-influenced) | Back-office prototypes are a real use, but generic tools already cover the generic case |
| About 80% of small business owners report trouble sending and receiving payments; owners want "more flow, not more features" | Workday, FreshBooks with Stripe (vendor) | Quotes, invoices and payment reminders are a sharp, recurring pain |
| Short-form video is the top social format in 2026; 91% of businesses use video | Sprout Social, Wyzowl via Piktochart | Demand is real, but no SMB-specific data was found |

Most sources are vendor blogs; treat the numbers as direction, not proof.

## Two axes to place any idea

- **What the agent makes:** a presence page · a customer-facing document · an
  operations app · a short marketing video.
- **Who it serves:** "SME" (local B2C shops: café, spa, retail, household
  business) · "Biz" (B2B companies: distributors, small factories,
  logistics, agencies).

## Four directions

### D1. Presence pack: the shop's or company's face online

One-page sites and Zalo-shareable mini pages. SME blocks: menu or price list,
opening hours and map, booking CTA, Zalo and QR contact, voucher, reviews,
before/after gallery. Biz blocks: capabilities, factory and certifications,
project references, request-for-quote form.

- Reuses: landing blocks, tastes, grammar, lint, `i-design` as they are.
- Depends most on: agent-made pages looking clearly better than Sapo/Ladipage
  templates.
- Fails first if: the motion and taste layer is not what SME buyers value;
  they pick by price and speed.

### D2. Customer-facing documents: quotes, invoices, reminders

Pages a customer of the SME reads on a phone or prints: quote, order
confirmation, receipt, invoice view, debt statement, payment reminder with a
VietQR code, price list or catalog PDF. This is the "customer face" the earlier
doc said every block needs.

- Reuses: tastes (brand switching), lint; fills the planned "Print & PDF" group.
- Depends most on: the document being useful without a backend (static,
  filled from data the agent is given).
- Fails first if: users need these documents generated inside their POS or
  accounting software, not as stand-alone pages.

### D3. Operations prototypes: job blocks and kits

The earlier doc's direction: job blocks with needs/gives/emits, shared
entities, kits per business model and maturity level.

- Reuses: app-ui pieces, MES template; needs a new work-screen taste and grammar.
- Depends most on: guessing the shared schema right, and on interviews only the
  owner can run.
- Fails first if: the second kit forces the first kit's blocks to change, or the
  café and distributor kits compete head-on with KiotViet and Sapo, where the
  owner has no edge.
- Variant worth noting: aim D3 at **Biz operations the owner knows** (small
  warehouse, small factory: receiving, stock count, work order, shift report)
  instead of cafés. That uses the WMS/MES experience and the MES template
  already in the library.

### D4. Short marketing video for SMEs

Product reels, promo clips, menu motion boards, built from the motion and
video parts of the library.

- Reuses: effects, `akvideo.js`, storyboards.
- Depends most on: SMEs wanting designed motion rather than phone-shot video.
- Fails first if: CapCut-style templates already cover what they need. No SMB
  data found to settle this.

## Recommendation

Start with **D1 + D2 together as one "customer-facing" pack**, then pick D3's
Biz-operations variant as the second step.

- D1 and D2 run on the pipeline that is already proven, need no schema and no
  backend, and every SME and Biz customer needs them whatever their business
  model.
- D2's documents are exactly the customer face D3 will need later, so nothing
  built now is thrown away.
- For D3, the owner's WMS/MES edge is a stronger starting point than cafés,
  where Vietnamese POS vendors already own the market.
- D4 stays parked until there is evidence that SMEs want designed motion.

The cheapest test: one SME (for example a spa) and one Biz (for example a
small furniture workshop) brief, each producing a presence page plus a quote
and a payment reminder, run through `i-design` with lint. If the agent's
output is not visibly better than a template site, D1 is weaker than it looks.

## Mobbin check (2026-12-08)

Nine Mobbin searches across the four directions: customer invoice pages,
quotes sent for approval, café menu sections, location and hours sections,
spa booking flows, POS checkout, owner home screens, inventory lists.

**Customer-facing documents (D2) are rich and share one shape.** Mercury,
PayPal, Airwallex, Square, HoneyBook, Jobber, Upwork, Contra and Squarespace all
send the customer a page with the same parts:
1. A sentence headline with the amount: "SLMobbin has requested a payment of
   $145.00", "Mobbin Pte Ltd sent you an invoice".
2. Due date and a status pill ("Awaiting payment", "Awaiting response").
3. The paper document as a preview, with Download PDF.
4. One primary action (Pay, Accept the estimate, Approve and fund) and one soft
   secondary (Request changes, Decline).
5. On the owner side, a split editor with a live "client view" preview.

Contra adds a milestone and deposit schedule; Jobber's quote opens with the
business logo and a "Who we are" paragraph; Squarespace renders the estimate as
a full branded page with a hero photo and a dark "Your package" band. In those
three, **the document is also a presence page**: D1 and D2 merge.

**Small-shop presence pages (D1) win on identity, not layout.** The strongest
café results (Monte, Little Amps Coffee, Corgi) use ordinary sections: menu as a
typographic price list, hours, address, "Book a table". What sets them apart is
an illustration, curved type, a single brand colour, and live details in the
hero ("Open today til 1:30pm", the local temperature) and holiday trading hours.
This is the taste and signature-moment layer the library already has.

**Booking (D1 for service shops) is a short, stable flow.** Fresha: shop page
with rating, open/closed state and "Book now" → services with duration and
"from" price → date strip and time slots → review with total → payment →
"Appointment confirmed" as a full-screen moment → detail with Add to calendar,
Get directions, Send message. The confirmation screen is a natural place for one
motion moment.

**Operations screens (D3) are thin on Mobbin.** No staff-side POS screen came
back, only consumer checkouts. Owner home screens (Jobber, Squarespace, Revolut
Business, Mercury, Shopify) are either a balance hero with a chart or a setup
checklist; inventory screens (Fresha, Square, Squarespace) are standard data
tables. The library's existing data grid and dashboard shell already cover
this; Mobbin offers little to learn here, and Vietnamese POS patterns would have
to come from KiotViet or Sapo directly.

**What this changes:** it strengthens the recommendation and sharpens it. The
first pack should be **branded customer surfaces**: presence page, menu or
price list, booking, quote, invoice or payment request, confirmation. They
share one brand taste, one "client view" shape and one motion budget, and the
owner-side editor can wait.

Screens cited: [Mercury invoice](https://mobbin.com/screens/d9aec0ce-0442-4764-99b1-c6f2fdc4c1be),
[Square client view](https://mobbin.com/screens/830087fe-1ffe-40bf-b406-f277e8c12e0e),
[HoneyBook invoice](https://mobbin.com/screens/7f56886f-9b0b-4e83-9c49-e095c810975d),
[PayPal estimate](https://mobbin.com/screens/c6ebaab2-3369-4f7f-9e70-6577f528406f),
[Jobber quote](https://mobbin.com/screens/a2068028-3a1b-4ad6-b162-596f0d170f0a),
[Squarespace estimate](https://mobbin.com/screens/0806b9d0-e04e-4f1a-91c4-f96395d84211),
[Contra milestones](https://mobbin.com/screens/96e6ebf3-497f-41c2-8e6b-5776f1a63541),
[Monte hero](https://mobbin.com/sites/sections/2f083c6a-8cf1-40af-823b-bee1ce8f419a),
[Monte menu](https://mobbin.com/sites/sections/9cea9d4c-5557-44cf-97e4-41d7d086df12),
[Monte hours](https://mobbin.com/sites/sections/6ecba422-fe26-482b-8225-8e24ec959d84),
[Little Amps Coffee](https://mobbin.com/sites/sections/74a3a0da-d93a-419b-a675-1a641b46a4eb),
[Fresha booking flow](https://mobbin.com/flows/7121fd1b-35ef-48da-87d5-aacbd1ba81a8),
[Jobber owner home](https://mobbin.com/screens/7c26cbf3-c152-4731-b827-e411bcbd5cc7),
[Square low stock](https://mobbin.com/screens/bb0760a1-78c3-42da-8536-e6e3c492e280).

## Unresolved questions

1. Who is the real end customer: the owner's own clients (agency work), the
   owner's products, or only internal demos for the agent?
2. Does "Biz" mean B2B companies, or larger SMEs (S2–S3) in general?
3. Is there a business the owner can show results to, so the test is judged
   by a real user and not only by lint?

## Sources

- [quanlynhanuoc.vn — SME digital transformation in Vietnam (2026-06)](https://www.quanlynhanuoc.vn/2026/06/03/chuyen-doi-so-tai-doanh-nghiep-nho-va-vua-o-viet-nam-thuc-trang-va-ham-y-chinh-sach/)
- [quanlynhanuoc.vn — Support policy for SME digital transformation (2026-09)](https://www.quanlynhanuoc.vn/2026/09/15/chinh-sach-ho-tro-chuyen-doi-so-cho-doanh-nghiep-nho-va-vua-o-viet-nam-thuc-trang-va-giai-phap/)
- [Tiền Phong — Websites as a long-term digital asset](https://tienphong.vn/doanh-nghiep-ngay-cang-chu-trong-dau-tu-website-nhu-mot-tai-san-so-dai-han-post1866707.tpo)
- [MISA AMIS — Landing page tools 2026](https://amis.misa.vn/11704/tong-hop-cac-phan-mem-tao-landing-page/)
- [MISA AMIS — Where SME digital transformation should start](https://amis.misa.vn/277599/chuyen-doi-so-doanh-nghiep-vua-va-nho/)
- [Brands Vietnam — Zalo Mini App for businesses](https://www.brandsvietnam.com/congdong/topic/338606-Mini-App-Zalo-Doanh-nghiep-duoc-loi-gi-trong-quot-cuoc-choi-moi-quot)
- [Brands Vietnam — Retail loyalty from app to Zalo Mini App](https://www.brandsvietnam.com/congdong/topic/retail-loyalty-tu-app-den-zalo-mini-app)
- [Sapo — CNV Loyalty mini app](https://www.sapo.vn/blog/mini-app-cnv-loyalty-da-co-mat-tren-sapo)
- [Softr — Best vibe coding app builders 2026](https://www.softr.io/blog/best-vibe-coding-app-builders)
- [Teamvoy — Internal vibe coding platforms 2026](https://teamvoy.com/blog/best-internal-vibe-coding-platforms/)
- [Workday — Invoicing software features](https://blog.workday.com/en-gb/essential-features-for-small-business-invoicing-software.html)
- [FreshBooks — State of financial flow](https://www.freshbooks.com/hub/payments/the-state-of-financial-flow-how-freelancers-and-small-businesses-are-reclaiming-time-cash-and-confidence)
- [vcita — 2026 small business digital adoption report](https://intandem.vcita.com/the-2026-small-business-digital-adoption-report)
- [Sprout Social — Social media video statistics](https://sproutsocial.com/insights/data/social-media-video-statistics/)
- [Piktochart — Video marketing statistics 2026](https://piktochart.com/blog/video-marketing-statistics-2026.md)
