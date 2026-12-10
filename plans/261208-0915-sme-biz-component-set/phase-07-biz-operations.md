# Phase 7: Biz operations (group 9)

Back to [plan](plan.md) · Anatomy: [04-biz-and-kits.md](anatomy/04-biz-and-kits.md) · Item done: see [Phase 3](phase-03-foundations-tastes.md)

## Scope (4 items, 1 flow)

- `work-order`, `material-norm`, `production-report`, `dispatch-plan`.
- Flow `flow-produce`: work order → production report → dispatch plan → delivery run → delivery note.
- Builds on `appui:machine-table`, `appui:oee-gauge-card`, `appui:drag-and-drop-kanban` and the MES template.

## Files

| Action | File |
|---|---|
| Modify | `lib/biz-ui.js`, `lib/biz-flows.js` |
| Create | `demo/biz/workshop-ops.html` (desktop planning plus a phone floor view) |

## Validation

- Every item meets the Phase 3 definition of done.
- `material-norm` cost roll-up matches a hand-calculated sample.
- `dispatch-plan` warns when a vehicle goes over capacity and blocks dispatch until fixed or confirmed.
- `flow-produce` clicks through and fires `biz:delivered`.
