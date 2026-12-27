# Contributing to Study Alto

You can help by checking a syllabus reference, reproducing a bug with synthetic data, reviewing accessibility or writing code. Read the [community standards](CODE_OF_CONDUCT.md) and [local setup](README.md#run-locally) first.

## Choose one problem

Pick a [starter task](ROADMAP.md) and search existing issues before opening one. The [draft catalog](docs/ISSUE_DRAFTS.md) contains ideas, with B, I and A indicating increasing scope. Mention a draft ID when relevant. Older drafts may already be implemented. Describe the current experience, the smallest useful change and how you will verify it. Discuss changes to grading, stored data, privacy or deployment before implementation. Report sensitive problems through [SECURITY.md](SECURITY.md).

## Work on a branch

Fork the repository, clone your fork and create a topic branch with `git switch -c improve/lesson-search`. Use the existing npm lockfile. Follow the style of the module you touch and keep formatting changes focused. For curriculum edits, cite a source, track, year and session. Link to exams instead of uploading third-party papers.

| Command | What it verifies |
| --- | --- |
| `node --test tests/engine.test.mjs` | Pure scheduling, grade and progress logic without installed packages |
| `npm test` | Engine and connector schema tests, weekly calculations and the source service in disposable Miniflare D1 |
| `npm run setup` | Production-style build and local-only pending migrations |
| `npm run test:built` | Compiled guest page, accounts, recovery, isolation, synchronization and sharing |

Use the ordered SQL files as the current schema. The Drizzle metadata ends at 0002. Do not regenerate or rewrite applied migrations. Test additive SQL against both empty and populated synthetic stores. Keep local state, platform configuration overrides and secrets out of commits.

## Review a lesson or solution

Run `npm run papers` for gaps. Check paper metadata in `app/exams.json`, full lessons in `app/cours.mjs` and worked solutions in `corrections/`. For a factual correction, give the exercise number, the exact step, your calculation and a public reference. A report alone is welcome. Never upload a school transcript, student paper or copyrighted textbook.

For a new solution, agree on the paper first. Follow the existing Markdown format, preserve the official point distribution and use the matching catalog ID, for example `math-2026-n`. Add the ID as the paper’s `alto` field. To regenerate a single PDF locally after setup, use a disposable checkout and run the following commands.

```sh
npm install --no-save --package-lock=false playwright
npx playwright install chromium
node scripts/corrections.mjs math-2026-n
node --test tests/catalog.test.mjs tests/cours.test.mjs
```

Replace the example ID with your own. Inspect the PDF for clipped formulas, pagination and scoring. Include the Markdown and matching PDF together. Only render trusted sources. Automated checks cannot establish whether a scientific answer is correct.

## Request review

Add a regression test for behavior changes. For UI work check narrow and wide windows, keyboard navigation and a fresh account. For date logic include a boundary case and state the time zone. Run the full checks above and inspect `git diff --cached` before committing. Explain any check you could not run. Include reproduction steps, synthetic screenshots where useful and migration implications in your pull request.

Maintainers should verify the acceptance criteria, CI, accessibility, privacy and license provenance before merging. Please explain review decisions and give contributors a chance to address feedback. Submit only work you can license under the project terms and preserve third-party attribution.
