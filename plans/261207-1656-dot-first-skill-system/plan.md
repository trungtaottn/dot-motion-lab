# Plan: our own skill set, starting with the Dot style

Date: 2026-12-07 · Status: **Phases 1–7 closed on 2026-12-10; Phase 7 ended without meeting its "Done when" bar (see Phase 7)**

## Goal

The agent **combines items by itself** from the library into good-looking pages with no slop, and can **switch taste** just by switching one taste profile. The library is extensible: a new item only needs tags, no recipe rewrite. Lookup is fast and cheap in tokens. Evals show it does better than using no skill and better than `ak-frontend-design`.

This round covers **only the Dot style**. Other styles and the UX, motion and video skills are left for later expansion, reusing the framework and tools from this round.

## Design principles (v2)

Three separate layers, each changing independently:

| Layer | What it is | Who decides | When it changes |
|---|---|---|---|
| **Library** | Tagged items: `motif`, `role`, `energy`, `cost`, `platforms`, `avoid` | You add over time | Continuously, free to grow |
| **Taste profile** | Tokens (colour, fonts, type scale, radius, spacing) + a few rules specific to that taste | You choose, or extract from a reference page | Per project, or when you want a different taste |
| **Composition grammar** | Taste-independent rules: 1 signature motif family per page, effect budget, layout rhythm, grid alignment, consistent type scale | Fixed, edited only when evals show a need | Rarely |

The agent is free to choose and combine items, using the tokens **of** the taste profile in use. There is no ready-made recipe.

### Controlled freedom: hard rules, soft grammar, declared rule breaking

The agent may loosen the grammar to be imaginative and surprising, but there is a stopping point:

| Rule kind | Examples | What the agent may do | How lint handles it |
|---|---|---|---|
| **Hard rules** | The slop list (colour bar before a component, arbitrary rounding, text < 14px), readable text, horizontal overflow, console errors, reduced-motion, performance | Never break | Error, must fix |
| **Soft grammar** | 1 signature motif family, per-screen effect budget, layout rhythm, grid alignment, type scale | May break **at most 2 rules** per page, if declared in the brief: `Surprise: break <rule> because <reason from the content>` | Declared break: noted. Undeclared break: error |
| **Ceiling** | No more than 2 times the budget of the broken rule (e.g. breaking "1 motif family" allows at most 2 families, not 5) | Do not exceed | Error |

Stopping point of the process: at most 3 rounds of render → grade → fix. If hard rule errors remain after 3 rounds, stop and report; do not keep adding effects.

Reason: the Tết page is what combining without a stopping point produces: about 25 effects, a new idea in every section, red backgrounds everywhere. The mechanism above keeps room for deliberate surprise but blocks exactly that kind of "running wild".

## How skills are built

Every `i-*` skill is built with the same formula, from 3 sources with 3 different roles:

| Source | Role | How it is used |
|---|---|---|
| **AgentKit's `/ak-skill-creator` flow** | **Process**: how to build, check, evaluate | Run `/ak-skill-creator create` for each skill and go through every step: choose the target → capture intent + decide placement → research → plan reusable content → initialise (`init_skill.py`) → write → check and eval → package/register → iterate. Check with `quick_validate.py` and `lint_cruft.py --routing`. Eval following `assets/eval-cases.example.json`: train/holdout cases, comparison against no skill, correct-activation cases and neighbouring cases that must not activate |
| **[ibelick/skills](https://github.com/ibelick/skills) (MIT)** | **Content base**: anti-slop taste, how to extract taste | Fork and rewrite for plain HTML + the Dot library: `baseline-ui` → hard rules; `extract-taste` → `i-taste` and the taste profile format; `improve-ui` → evidence-based grading; `fixing-motion-performance`, `filming-software` → reference for `i-motion`/`i-video`. Keep the LICENSE file and credit the source in every skill that uses it |
| **Other AgentKit skills** | **Reference when needed** | `ak-frontend-design` (fixed brief, render → self-grade → fix loop), `ak-ui-ux-pro-max` (data + `search.py`), `ak-motion-design`, `ak-motion-video`, `ak-design-system`. These skills have a Proprietary license: learn only structure and method, write our own content, do not copy files, data or scripts verbatim |

Priority when sources differ: your taste and the Dot Motion Lab library > the ibelick base > AgentKit reference. The `ak-skill-creator` process always applies in full.

## Current state (measured 2026-12-07)

- 134 Dot items: 120 effects, 14 blocks. Nearly all use canvas, 90 items are low cost.
- Uneven spread: 32 loaders, 27 background/hero, 12 text, 12 page transitions, 10 cursors, 9 data, 6 image, 4 3D, 3 scroll/storytelling.
- The whole library has 12 radius values, 22 font sizes, 100 gradient uses, hard-coded in each item. So taste cannot be switched today: each item carries its own taste.
- Taste references: AgentMail, Polar, Cosmos.
- Sample failure case: `D:\PPTX\tet-2027-dotlab`.

## Phases

### Phase 1: Taste profile format + first 2 profiles
- Format `taste/<name>/`: `tokens.css` (CSS variables by role: `--ground`, `--ink`, `--ink-soft`, `--line`, `--accent`, `--sans`, `--mono`, `--radius`, type scale, spacing scale) + `taste.md` (3–6 rules with numbers, do/avoid). Writing approach taken from ibelick's `extract-taste` (MIT).
- 2 profiles to prove taste can be switched: one dark (AgentMail style), one light (Cosmos style).
- A tool that extracts a taste profile from a reference URL or image, so you can add new tastes yourself later. This is the seed of the `i-taste` skill: fork ibelick's `extract-taste` (MIT, keep `measure.mjs`), package with `/ak-skill-creator create i-taste` once the profile format is stable.
- Done when: you approve 2 profiles.
- Status 2026-12-07: the first version (tokens and rules only) was judged to lack substance. Format changed: each profile now also has a signature (`signature.js`), layout moves, sample components (`kit.css`) and `landing.html`. Three profiles: `ink`, `paper`, `graphite` (Polar). **Approved.** Still owed: packaging the `i-taste` skill (not done).

### Phase 2: Composition grammar + anti-slop rules
- `docs/composition-grammar.md`, clearly split into two kinds:
  - **Hard rules**: anti-slop rules with numbers, rewritten from `baseline-ui` (credit MIT) + your list: no colour bar before a component, radius per profile, at most 1 accent colour, no gradient unless the taste profile allows it, text ≥ 14px, no horizontal overflow, respect reduced-motion.
  - **Soft grammar**: 1 signature motif family per page, repeated in several roles; at most N effects per screen; 1 main motion per section; layout rhythm changes every 1–2 sections; every block on the 12-column grid; only font sizes from the profile's scale.
- Format of the rule-break declaration line in the brief, and default budget values. A taste profile may override budgets (e.g. a festive taste allows 2 effects per screen).
- Done when: you approve.
- Status 2026-12-07: `docs/composition-grammar.md` **approved**, including the section "Making the page memorable".

### Phase 3: Tag the 134 Dot items and move them to tokens
- Tag each item: `motif` (halftone, dither, dot-grid, pixel, point-cloud, stipple…), `role` (hero, text, image, transition, data, loader, background), `energy` (low/medium/high), `taste: ok | cut`.
- Edit the CSS/canvas of kept items to read only taste profile variables. Switching profile switches the whole item.
- Off-taste items: a list for you to approve, then **hide** from agents (`taste: cut`, `tools/dml.py` does not return them). Do not delete from the library.
- Canvas text currently hard-codes Archivo (`textMask` in `lib/core.js`): make it read the profile's font.
- Write a new `docs/CONTRIBUTING.md`: adding an item = write token-based code + tag it, so the library is easy to extend.
- Done when: every `ok` item renders correctly with all 3 taste profiles, and passes lint.
- Status 2026-12-07: 134 items tagged (`lib/dot-tags.js`), canvas and CSS moved to tokens, `index.html?taste=<name>` added, CONTRIBUTING rewritten, `data/` regenerated. **Decided: hide no item yet**, all 134 stay `ok`. After Phase 5, hide only items that the demo pages show an agent picking and breaking the page with; [18 items to watch](phase-3/proposed-cut.png). If `inverting-sweep` or `glitch-text` is hidden, swap the effect in the `cta-band` and `404-page` blocks. "Passes lint" waits for Phase 4.
- Left for Phase 4: under reduced-motion some canvas effects still run (e.g. `pixel-rain` accumulates position every frame) and some freeze on an empty first frame; `lib/uic3-flow.js` (Flow style) has a pre-existing console error.

### Phase 4: The `tools/dml.py` tool
- `search` (filter by motif, role, energy, platform, cost), `get <id>`, `motifs` (list motif families and the roles each currently has) → returns a few lines, not the whole JSON.
- `lint <page.html> --taste <name> [--brief <file>]`: measures the rendered page (Playwright): tokens outside the taste profile, number of radius values, number of font sizes, number of accent colours, colour bars, gradients, number of signature motif families, effects per screen, minimum text size, grid alignment, horizontal overflow, console errors.
- Results in 3 levels: **errors** (hard rules, undeclared soft rule breaks, past the ceiling), **noted** (declared soft rule breaks), **passed**. Reads the `Surprise:` line in the brief to know which rules may be broken.
- Done when: lint reports errors correctly on the Tết page; reports a pass on the Phase 5 demo pages; and a test page breaking 1 declared rule gets it noted, not reported as an error.
- Status 2026-12-07: `tools/dml.py` exists (with `dml_lint.py`, `lint-probe.js`), plus `lint --items` to check hard rules per item. Results:
  - 134/134 Dot items pass the hard rules with all 3 tastes. The "passes lint" condition of Phase 3 is met.
  - The three taste profile `landing.html` pages: pass, no errors. A test page with a declared `type-scale` break: noted; without the declaration it is an error. A deliberately wrong page: all measurements caught it.
  - The Tết page (`ink` taste): 15 errors, runs about 5 minutes. Under `reduced-motion` lint over-reports in two places: the countdown (the page does not declare `role="timer"`) and the text inside the unopened envelope. The `accent`, `radius`, `type-scale` errors are mostly because the page uses its own palette and type scale, following no profile.
  - Reduced-motion: `run()` in `lib/core.js` fast-forwards to a settled frame and stops.
  - "Reports a pass on the Phase 5 demo pages": met for both pages (2026-12-07).
- Known lint limits are recorded under "Checking with lint" in [composition-grammar.md](../../docs/composition-grammar.md). `lib/uic3-flow.js` (Flow style) still has the old console error, not fixed.

### Phase 5: Prove self-composition works
- Have an agent (no skill yet, only grammar + tools) build 2 demo pages on its own: same brief, 2 different taste profiles.
- Record what the library lacks (expected: video-like scroll/storytelling scenes) to add later.
- Done when: you approve the 2 pages and clearly see the same content in different tastes.
- Status 2026-12-07: `demo/ink.html` and `demo/paper.html` built from `demo/brief.md`, both pass lint (also closing Phase 4's "reports a pass on the demo pages" criterion). **Approved** after one round fixing layout, font sizes and offsets. The gaps and findings were filled and fixed in a following round (the Dot library now has 138 items, none hidden): [phase-5/findings.md](phase-5/findings.md).

### Phase 6: The `i-design` skill
- Skill set prefix: `i-`. This skill is named `i-design` (no "dot" in the name because it will extend to other styles). Later skills: `i-taste` (extract taste profiles), `i-motion`, `i-video`, `i-ux`.
- Run `/ak-skill-creator create i-design --project`, content base from ibelick's `baseline-ui` + `improve-ui`, with `ak-frontend-design` as reference for the self-grading loop. Short `SKILL.md` (outcome to reach; process: read the brief → choose or receive a taste profile → choose the signature motif family → decide whether to break any rule for surprise, and declare it → search → build → lint → fix, at most 3 rounds; done criteria; common errors); `references/` (grammar, rules); calls `tools/dml.py`.
- Lives in the repo at `skills/i-design/`, symlinked into `~/.claude/skills`.
- Done when: `quick_validate.py` and `lint_cruft.py` pass.
- Status 2026-12-07: `skills/i-design/` exists, linked (junction) into `~/.claude/skills`. `quick_validate.py` passes; `lint_cruft.py` has no high-severity finding, 1 medium one remains, kept because it is a real limit of the grammar (at most 2 declaration lines).
  - Why a separate skill is needed: `ak-frontend-design` is a general skill, Proprietary license, and does not know Dot's library, taste profiles or lint.
  - Added `dml.py shots` (per-screen images at 1440 and 375) and `skills/i-design/scripts/library.py` (fetches library files for pages outside the repo).
  - On the request to "build in English": the skill, `tools/`, `composition-grammar.md`, `taste-profiles.md` and the three `taste.md` files have been switched to English. The declaration line is now `Surprise: break … because …`.
  - The rest (library content in `lib/`, `data/`, the gallery, `demo/`, `taste/*/landing.html`, README, AGENT, CONTRIBUTING, the plan) was still Vietnamese at that point; the translation was completed on 2026-12-07. Item names and tag values are English too, so ids that came from Vietnamese names changed (for example `fx:chu-giai-ma` is now `fx:decoding-text`).
  - The mechanism was trial-run on a page outside the repo (pass) and the two demo pages were linted again (pass). Agent behaviour is **not yet** evaluated and activation not yet measured: that belongs to Phase 7.

### Phase 7: Eval
- 10–12 dot briefs (SaaS/AI landing, event, portfolio, dashboard, loader/page transition, the Tết page rebuilt in dot style), each run with at least 2 taste profiles. Split 2/3 train, 1/3 holdout.
- Compare 4 configurations: no skill · `ak-frontend-design` · `baseline-ui` · `i-design`.
- Grade on two axes, because we want surprise without running wild:
  - **Coherence**: lint (automatic, no errors allowed) + rubric on 375/1440 screenshots (one main idea, clear hierarchy, grid alignment, readable).
  - **Surprise**: rubric scoring "is there something I did not predict that still fits the content", compared with the no-skill version. Every declared rule break must have a reason tied to the content.
  - You review the holdout set and grade both axes.
- "Running wild" cases: a few briefs that deliberately invite excess (e.g. "make it really grand, lots of effects"). Pass when the agent stops at the ceiling and still passes the hard rules.
- Record tokens, time, number of fix rounds.
- Activation cases: a UI design brief turns `i-design` on; backend or video work does not.
- Done when: `i-design` beats all 3 other configurations on coherence, does not lose on surprise, and passes every "running wild" case in the holdout.
- Status 2026-12-08: **in progress**. Cases and harness are in `skills/i-design/evals/` (12 page briefs, 8 train and 4 holdout; 12 activation cases; `run.py`). Results go to `D:\dot-motion-lab-eval`, outside the repo. Model: `claude-sonnet-5-5`, one run per case.
  - Activation with this machine's catalog: 0/6 design briefs chose `i-design`, 0/6 false activations. A fresh session lists 202 skills, 99 of them by name only, `i-design` included. With only `i-design` installed: 6/6 and 0/6. The description works; the catalog hides it.
  - Pilot (`saas-agent-inbox`, `ink`; no skill, `i-design`, `ak-frontend-design`): all three pass lint with no errors and look nearly the same, 4.5–6.2 minutes and about $0.5–0.6 each. Every configuration gets the library, and the taste profile already fixes the signature scene and layout. One sample, so no conclusion yet.
  - Train set (8 briefs, one taste each, 3 configurations, 24 results): lint passed on `i-design` 6/8, `ak-frontend-design` 6/8, no skill 4/8. One result per configuration is `unknown` (no `RESULT` line, cause not checked: `upload-loader` for `i-design` and no skill, `usage-report` for `ak-frontend-design`). `i-design` has the only hard-rule error (`contrast`, `oss-year-recap`). Average 6.8 / 7.9 / 5.7 minutes. The `soft` column of `run.py` also counts declared breaks listed under NOTED, so do not compare it until fixed. Screenshots not reviewed yet.
  - Not run yet: the holdout, the `baseline-ui` configuration (not installed), blind rubric grading.
- Status 2026-12-10:
  - The `contrast` error was a lint false positive (text scrolled under a sticky panel); `tools/lint-probe.js` is fixed. The `unknown` results were lint crashes under parallel load; `run.py` now retries and keeps stderr. After regrading, Sonnet train lint passes: `i-design` 8/8, `ak-frontend-design` 7/8, no skill 4/8.
  - Weaker-model run: `run.py` can drive the `pi` agent. With `opencode-go/muse-ember-1.1-free`, 6 briefs passed lint for both no skill and `i-design`, so lint does not separate them; the differences are visual.
  - After the skill revision (dot counts capped with a stated unit, each fact said once, self-review rows), the same 6 `i-design` runs pass lint again. Seen in screenshots, one run each: large numbers are no longer solid blocks (`saas-agent-inbox`, `oss-year-recap`); the meetup and usage-report pages repeat less; `coffee-roaster` got worse (abstract patterns instead of the bean pictures of the first run). The "one idea of this subject" line in the brief template was added after these runs and is untested.
  - Ember handled these briefs well, so it does not stand for the weakest models.
  - Closing run with Ember: `i-design` on all 14 earlier brief and taste pairs plus one each for the new `field`, `bloom` and `night-event` tastes; no skill on the holdout (8) from the run before. 17/17 `i-design` pages pass lint, 3.4–9.2 minutes each; all ran `dml.py new`, and all reports list assumptions and end with `Not checked:`. The three new tastes were used and look distinct, one run each, no baseline.
  - A first closing run was partly wasted: `run.py` preferred an old `snapshot` folder without the new tastes. It now stops when the requested taste is missing there.
- Closed 2026-12-10 by the owner's decision. Against "Done when":
  - **Beats the others on coherence: not shown.** Lint does not separate the arms (holdout passes 8/8 both with and without the skill). In screenshots read by the agent, not blind and not by the owner, `i-design` pages are shorter and more restrained, and not clearly better.
  - **Surprise does not drop: not scored.**
  - **"Running wild" holdout cases: both stay under the ceilings and pass the hard rules.**
  - Not done: `baseline-ui` (not installed), blind rubric grading, activation on this machine (0/6, type `/i-design`).
- Known gaps, for a later round:
  - The main action can be missing and lint still passes: both `grand-hackathon` pages have no sign-up form (the no-skill pages have one); `ink` has no sign-up control at all, `graphite` links to a made-up `mailto:` address that it declares as a placeholder. Likely cause, not tested: the taste scaffold has no form and the skill says to keep its layout.
    - Fixed after closing (2026-12-10): `dml.py new` adds a main-action block with a form, the brief carries an `Action:` line, and lint has a hard rule `action`; both `i-design` hackathon pages now fail it. Re-run with Ember (`D:\dot-motion-lab-eval\action-fix`, one run each): both hackathon pages now have a working form and pass lint. A new `free-festival` case (no library taste, the agent invents the look) passed in both arms; both arms arrived at much the same idea. Refresh the eval `snapshot` folder before the next batch, or it grades with the old tools.
  - `photo-portfolio` shows one placeholder per series where the no-skill page shows every photo; `usage-report` draws its monthly bars much dimmer than the no-skill page.

## Later expansion
- More tastes: extract a profile from a reference page (Phase 1), no skill edit needed.
- More styles (Soft, Liquid, Flow, Graphic): repeat Phase 3 (tags + tokens), sharing the grammar, lint and eval.
- After that, split out motion and video skills the same way.

## Settled decisions (2026-12-07)
- Skill set prefix: `i-`.
- Rejected items: hide only, do not delete.
- The agent may loosen the grammar to create surprise; hard rules, declared breaks, ceilings and eval make it stop at the right point.
- Build skills with the `/ak-skill-creator` flow, content base from ibelick/skills, other AgentKit skills as reference when needed.

## Starting the next session (Phase 3)
- Read first: `docs/taste-profiles.md`, `docs/composition-grammar.md`, open `taste/preview.html`.
- Canvas effects take `pal = [--ground, --ink, --accent]`; `taste/mount.js` shows how to read tokens.
- Check profiles: `python tools/taste/check_profile.py taste/ink taste/paper taste/graphite`.
- `lint` belongs to Phase 4, so Phase 3's "passes lint" condition can only be checked once `tools/dml.py` exists.
- Phase 1 lesson: with only tokens and rules, a taste is just a colour swap; it needs a signature scene and its own layout.
- Known weakness: the `graphite` dither waves are coarser than the source page.

## Starting the next session (Phase 5)
- Tools: `python tools/dml.py motifs | search | get <id> --taste <name> | lint <page.html> --taste <name> --brief <brief.md>`.
- Demo pages must put `data-item` on items taken from the library, otherwise lint does not recognise the motif family.
- Lint counts effects and checks the grid by approximate measurement: if a demo page is wrongly reported, fix lint, do not bend the page to it.

## Starting the next session (Phase 6)
- Read first: the Phase 6 section and "Settled decisions" above, `docs/composition-grammar.md`, `docs/taste-profiles.md`, [phase-5/findings.md](phase-5/findings.md), `demo/` (the brief and the two approved pages).
- The skill must teach what the reviewer fixed in Phase 5, because lint cannot measure it: content fills the frame, text is not too small, peer blocks are equal, offset only when the viewer sees why at once. Self-grade with per-screen images at 1440 and 375, not only full-page images.
- Still owed from Phase 2: packaging the `i-taste` skill (not done, not part of Phase 6).

## Starting the next session (Phase 7)
- Read first: the Phase 7 section, `skills/i-design/SKILL.md`, `docs/composition-grammar.md`.
- Run each brief in a clean directory outside the repo. The "no skill" configuration must not see `~/.claude/skills/i-design`.
- Briefs and pages are written in English; activation cases still need Vietnamese sentences too.
- Not yet checked: whether a fresh agent follows the skill correctly.

## Answered questions (2026-12-07)
1. At most 2 soft rules may be broken per page.
2. Three reference pages: AgentMail (`ink`), Cosmos (`paper`), Polar (`graphite`).
- Added a budget of at most 6 different effects per page.
