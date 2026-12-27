# Roadmap

## First contributions

Each task can be reviewed separately. Search the issue tracker before starting and mention the exact paper, lesson or browser in the title.

| Task | Starting point | Ready for review when |
| --- | --- | --- |
| Verify a worked solution | [Maths 2026, normal session](corrections/math-2026-n.md) | Recompute one exercise, cite the marking guide if available and explain any discrepancy. |
| Check a first-semester lesson | [Course text](app/cours.mjs) | Check one definition, its conditions and example against a public reference. Include the lesson ID. |
| Test keyboard navigation | [Welcome screen](app/welcome.jsx) | Record focus order from the first link to account creation, test reverse navigation and describe any invisible focus or trap. |
| Check a diagram on mobile | [Diagrams](app/diagrams.mjs) | Record the lesson ID, viewport and any overlapping labels at 320 and 390 CSS pixels. Include a synthetic screenshot. |

## Next milestones

1. **Curriculum accuracy.** Prioritize teacher review of the 22 full lessons and 58 solutions. Track the reviewer’s scope and date. Keep unreviewed material clearly labelled.
2. **Past paper coverage.** Run `npm run papers` for the current gaps. At 11.3, 18 papers lack a Study Alto solution. Add one at a time with a verified mark breakdown.
3. **Accessibility and regression testing.** Add browser coverage for the journey from the welcome page to a first study block. Test keyboard navigation, mobile layouts and both interface languages using disposable local accounts.

See [how to contribute](CONTRIBUTING.md) for checks and [older ideas](docs/ISSUE_DRAFTS.md) for background.
