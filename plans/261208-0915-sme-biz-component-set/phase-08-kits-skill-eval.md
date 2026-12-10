# Phase 8: Kits, agent guidance and eval (group 10)

Back to [plan](plan.md) · Anatomy: [04-biz-and-kits.md](anatomy/04-biz-and-kits.md)

## Scope

- 20 kits in `lib/biz-kits.js`, exactly as tabled in the anatomy, plus the default items each kit gets.
- Agent guidance: the 6 questions, the 6-step assembly, the 5 agent rules (from the "SME cần gì" doc), written for this library's commands.
- Eval with agent briefs, then SUS with real users.

## Files

| Action | File |
|---|---|
| Modify | `lib/biz-kits.js` |
| Create | Agent guidance reference: `skills/i-design/references/build-biz-app.md`, or a new `skills/i-biz/` (decide at phase start; open question in the plan) |
| Create | `plans/261208-0915-sme-biz-component-set/eval/briefs.md` (one short brief per business model, 8 total, plus 2 "do everything" briefs that invite excess) |
| Create | `plans/261208-0915-sme-biz-component-set/eval/results.md` |

## Steps

1. Write the 20 kits; `dml.py check-kit` passes for each.
2. Write the agent guidance: ask the 6 questions (or derive them from the brief and mark assumptions), pick the kit by model × level, turn on only the top 1–2 jobs plus required items, write the assembly, run `check-kit`, build with `get`, run `lint --biz`, report what was chosen and why, what is left for later, what the library is missing.
3. Package and validate the skill with the `ak-skill-creator` process (`quick_validate.py`, `lint_cruft.py --routing`), following how `i-design` was built.
4. Run the 10 briefs: pass when the agent asks or derives the 6 answers, picks the right kit, `check-kit` passes, every page passes lint, every item traces to a need, and the excess briefs stop at the kit's `on` list.
5. SUS: at least 5 real users per business model tested, target ≥ 80; record scores and the top 3 issues per kit.

## Validation

- `check-kit` passes for all 20 kits.
- Eval results recorded with tokens, time and fix rounds per brief.
- SUS results recorded (or marked pending with the reason, since it depends on access to real businesses).

## Open at phase start

- `i-design` reference vs separate `i-biz` skill.
- Who runs the SUS sessions and with which businesses.
