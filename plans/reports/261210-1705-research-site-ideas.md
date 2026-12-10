# What 19 reference sites suggest adding to the library

Date: 2026-12-10. Method: each site opened in a browser (home page, and one inner
page where it exists), then compared by item name with `data/catalog.json`
(731 items: 305 effects, 191 patterns, 48 blocks, 41 app components, 27
templates, 27 flows, 27 motion, 20 guides, 18 foundations, 22 planned,
5 storyboards; 194 palettes).

Take ideas and structure only. Write our own code; copy no screenshots, deck
pages, fonts or icon files without checking the licence first.

## Gaps worth filling, in suggested order

| # | Add | Seen at | Library today | Why it matters |
|---|---|---|---|---|
| 1 | Image and screenshot showcases that loop: orbit ring, isometric stack, 3D image wall, carousel flow, stack and scatter, spotlight, wipe reveal. Take the user's own pictures; dot and dither transitions between them | shotreel (102 motions in 9 groups), shotbase | 2 items take image input | Pages with real photos were the weakest eval result (`photo-portfolio`) |
| 2 | Closing family: footers by type (giant dot-drawn wordmark, small type, illustrative, grid, animated) | footer.design | 4 footer blocks | The end of a page is where our layouts look alike |
| 3 | Social card (OG image) made from the page's signature, 1200×630 | land-book (OG Images section) | none | Every published page needs one; the drawing code already exists |
| 4 | Scroll decks and report pages: investor day, quarterly results, brand guideline, impact and trend report, with print/PDF | slidshift (157 company decks, 5 types) | no slide template; "Print & PDF" is planned | Same page-making direction, reuses tastes |
| 5 | Type pairs and scales as named choices, Vietnamese coverage checked | fontshare (100 families, pairs), typescale (8 ratios) | one "Type scale" foundation | An agent inventing a look has nothing to pick fonts from |
| 6 | Try a palette on a real page in the gallery; make a brand taste from one colour and a logo | realtimecolors | 194 palettes, no preview on a page, no generator | Fastest way to a look that is not one of the 6 tastes |
| 7 | Dot icon set drawn on a pixel grid, with hover motion | neaticons (6 styles, hover motion), iconoir (1,671, MIT), lottiefiles | "Illustration & animated icons" is planned | Fills a planned group in our own style |
| 8 | Micro-interactions: odometer, dock, weight wave, word roll, read-along, parallax ticket, hold to publish | designbookmark/motion, uiverse | none by these names for odometer, dock, weight wave; magnetic button, scramble, ticket card exist | Small, cheap, useful on event and product pages |
| 9 | Generative and pointer-reactive backgrounds in dither and halftone, with grain | unicorn.studio (3D, text, mouse, dither, blur, retro, distortion, generative), shadergradient | many backgrounds, few react to the pointer | Hero scenes. Smooth gradients stay out: the grammar bans them by default |
| 10 | Icons, items and rules reachable by a coding agent: CLI, skill, MCP server | neaticons, designbookmark ("copy for Claude/Codex"), rive | CLI and skill exist, no MCP server | Helps the known problem that the skill does not turn itself on |

## Galleries to extract new tastes from

land-book (sites, sections, mobile, motion), darkmodedesign (dark sites), cosmos
(image collections, search by colour), footer.design, designbookmark/inspirations
(web, interface, motion, branding, posters), djectstudio (templates and UI kits,
commercial). Use `tools/taste/measure.mjs`. The `i-taste` skill that would
package this is still not built.

## Not proposed

- Rive and Lottie runtimes: library code is plain CSS and JavaScript only.
- Buying or copying kits (djectstudio, Neat Icons paid set).
- Video export as a new feature: `lib/video.js` already documents a frame-exact
  route; item 1 should plug into it.

## Not checked

- unicorn.studio/remix and fontshare.com/pairs rendered blank; land-book's
  section pages and some inner pages returned 404 at the addresses tried.
- Licences, apart from what the sites state on screen.
- Name matching can miss an item that does the same job under another name.
