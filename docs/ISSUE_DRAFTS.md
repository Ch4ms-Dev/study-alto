# Historical contribution ideas

These drafts predate 11.3. See the [current roadmap](../ROADMAP.md) before starting. For example, I09 now has a lint command and CI coverage.

This catalog tracks 30 original drafts. B01–B10 are implemented locally in handoff 01. I07 was implemented in handoff 02. A01, A02 (plan only, without uploaded files), A05 and A10 were implemented locally in handoff 07. The others remain proposals. No GitHub issues were filed or assigned. Each heading can serve as an issue title. The checkboxes define acceptance criteria. Before opening one, check for overlapping work and confirm the scope with maintainers. Use synthetic data throughout.

## Beginner — implemented locally, retained for verification

The descriptions below record the previous limitations. Use the checklists for regression testing.

### B01 · Match French accents in lesson search

`app/planner.jsx` lowercases names but keeps accents and query padding.
- [ ] Searching “ derivees ” finds “Dérivées” without changing its displayed spelling.
- [ ] A blank query restores all lessons allowed by the active stage filter.

### B02 · Derive exam years from the catalog

`app/planner.jsx` hardcodes 2023 through 2026 separately from `app/exams.json`.
- [ ] Each distinct year appears once, newest first, alongside All years.
- [ ] Adding a fixture with another year makes it selectable without editing JSX.

### B03 · Filter exam papers by session

The Exams view displays session names but only filters by subject, lesson and year.
- [ ] Offer all sessions and each distinct session from the data.
- [ ] Combining year and session shows only matching rows. Clearing the session retains the year.

### B04 · Give exam links distinct accessible names

Every external paper link in `app/planner.jsx` is labeled PDF.
- [ ] Each link announces PDF, subject, year, session and new-tab behavior.
- [ ] Inspect two links in the accessibility tree and verify their original destinations remain intact.

### B05 · Associate modal titles with dialogs

The shared Modal in `app/planner.jsx` has a visible heading without a programmatic title association.
- [ ] Each open dialog has a unique heading reference and the correct accessible name.
- [ ] Verify Escape, close button and focus return in the event and lesson editors.

### B06 · Announce revision preview changes as a whole

`app/welcome.jsx` updates a live total but the meter is a pair of generic elements.
- [ ] Expose current and maximum minutes through native or ARIA meter semantics.
- [ ] Keyboard toggles update both text and meter correctly at 0, 40 and 90 minutes.

### B07 · Reset all exam filters in one action

The empty state in `app/planner.jsx` suggests changing years even when a lesson excludes all matches.
- [ ] Provide a single reset action that clears every active paper filter.
- [ ] Verify the full list returns from an empty result without leaving Exams.

### B08 · Report skipped formats during folder import

Library.prepare in `app/library.jsx` silently removes unsupported files from mixed batches.
- [ ] Show accepted and skipped counts before upload without printing full paths.
- [ ] A PDF and an unsupported file queue only the PDF. An all-unsupported selection explains supported formats.

### B09 · Explain the 30-person limit before joining

`app/account.jsx` mentions group capacity in a generic failure message.
- [ ] Show the limit beside the join form before submission.
- [ ] Show current membership out of 30 from the returned rows, including members who do not share minutes.

### B10 · Validate exam catalog entries offline

Current weekly and access tests do not check the manually curated `app/exams.json`.
- [ ] Add an npm test check for HTTPS URLs, nonempty lesson tags, valid subjects and duplicate paper URLs.
- [ ] Demonstrate a malformed fixture fails with the affected row and field without fetching an external site.

## Intermediate

Changes that span data and UI or require a new development check. Provide regression coverage.

### I01 · Distinguish unreadable documents from empty scans

Library.importNotes catches extraction failures and stores the same unreadable flag as a textless scan.
- [ ] Corrupt DOCX and textless PDF fixtures show distinct guidance without leaking parser internals.
- [ ] Preserve original downloads and display legacy unreadable notes safely.

### I02 · Show attachment storage usage

The store enforces a 30 MB account limit. Library learns about exhausted storage from a failed upload.
- [ ] Return only the signed-in account’s used bytes including extracted text and show remaining space.
- [ ] Verify updates after import and deletion with two isolated accounts. Keep server limits authoritative.

### I03 · Let students cancel a batch import

`app/library.jsx` loops through the queue without a cancellation control.
- [ ] Stop before the next file, retaining completed notes and pending items with their correct captions.
- [ ] Test cancellation during extraction and upload. Retrying must not duplicate completed items.

### I04 · Bring the Drizzle schema in line with local D1

`db/schema.ts` and snapshots stop short of attachment chunks and weekly sharing in migrations 0003 and 0004.
- [ ] Model both changes and add a reproducible schema comparison against all five SQL migrations.
- [ ] Verify tables, indexes, defaults and keys on a fresh database. Preserve existing SQL and avoid duplicate ALTER statements.

### I05 · Make the coach’s note selection visible

`app/tutor.jsx` searches the last 25 eligible notes. An older relevant file can be omitted.
- [ ] Show searched versus eligible counts and allow choosing an older note within the same cap.
- [ ] With 26 fixtures verify a selected early file contributes a citation and excluded files do not.

### I06 · Add a previous-week view for private totals

`app/account.jsx` MyWeek shows only the current week even when older logs exist.
- [ ] Navigate back and return to this week. Completed weeks include Sunday evening.
- [ ] Test across New Year and confirm the shared ranking still covers only this week.

### I07 · Map group errors to the attempted action (implemented locally)

Friends.refresh in `app/account.jsx` gives invite advice even for failed leave or sharing operations.
- [ ] Differentiate join, leave, refresh and sharing failures with actionable retry text.
- [ ] Simulate a rejected sharing change and a network failure. Do not display an unconfirmed change.

### I08 · Keep file imports from duplicating identical notes

Each import creates a fresh ID in `app/library.jsx`, including repeated imports of the same file.
- [ ] Warn on matching content within the current account and offer skip or keep both.
- [ ] Accept different content with the same name and preserve access to older notes without fingerprints.

### I09 · Add reproducible lint checks

The package exposes ESLint 9 but the source archive contains no flat configuration.
- [ ] Configure linting for authored JS, JSX, TS and module files, excluding generated outputs and vendored bundles.
- [ ] Make npm run lint pass in a clean checkout and run in CI. Verify a deliberate undefined identifier fails.

### I10 · Exercise the welcome-to-planner flow in a browser

`verify-access.mjs` checks HTTP responses without exercising hydrated controls.
- [ ] Automate preview toggles, synthetic signup, adding an event and confirming it survives reload.
- [ ] Run against disposable local D1 at desktop and mobile widths with no requests to the live app or model host.

## Advanced

Agree on a design, privacy boundaries, compatibility and rollback before starting.

### A01 · Resolve competing saves without discarding edits (implemented locally)

The revision conflict message in `app/planner.jsx` directs users to reload and discard unsaved changes.
- [ ] Present both versions, preserve independent edits and ask before overwriting conflicting fields.
- [ ] Simulate two tabs editing the same and different lessons, then a third intervening save. Never silently overwrite a newer revision.

### A02 · Export and restore a private study archive (partly implemented locally)

Library downloads individual files but there is no whole-plan backup and restore workflow.
- [ ] Export a versioned plan plus originals and extracted text without session, recovery or group secrets.
- [ ] Validate sizes and references before confirmed restore. Test round-trip and failed import with no partial replacement.

### A03 · Rotate group invitations without dissolving the group

The friends action in `app/api/store/service.js` uses the room identifier as the invitation.
- [ ] Let only the host replace the invitation while preserving members and opt-in choices.
- [ ] Test old-code rejection, new-code acceptance and migration of existing groups.

### A04 · Support membership in multiple study groups

The members table keys on account alone and sharing updates target the whole account.
- [ ] Design an additive migration and group picker that retain existing memberships and isolate preferences by group.
- [ ] Verify leaving, hosting and sharing in one group never affect the other, including host departure.

### A05 · Add self-service account deletion (implemented locally)

Account settings support recovery and logout but no complete removal flow.
- [ ] Require fresh authentication and explain affected data and host consequences before confirmation.
- [ ] Verify removal of plans, chunks, memberships, recovery data and sessions without affecting unrelated accounts. Test retry after interruption.

### A06 · Reconcile abandoned uploads and plan references

The service commits files separately from the planner save. Cleanup targets unfinished chunks, leaving a gap after an interrupted save.
- [ ] Introduce a recoverable pending state or reconciliation policy with a documented grace period.
- [ ] Simulate interruption after upload, delayed plan save and concurrent imports. Reclaim only confirmed orphans and protect referenced files.

### A07 · Align private and shared week boundaries across time zones

`app/weekly.mjs` uses the device date while the group query uses Africa/Casablanca.
- [ ] Define and display the reference zone for each view and explain when their date ranges differ.
- [ ] Test Sunday-to-Monday rollover on devices ahead of and behind Morocco, including an offset change. Keep stored calendar dates stable.

### A08 · Add an opt-in text recognition path for scans (coach photos done in 08, library scans remain)

`app/library.jsx` extracts PDF text layers and relies on handwritten captions for photos.
- [ ] Offer on-device recognition for selected pages with progress, cancellation and editable output before saving.
- [ ] Test a scanned French page, Arabic sample and low-memory failure. No page images may leave the browser for recognition.

### A09 · Support a second curriculum without changing existing plans

`app/engine.mjs` fixes subject IDs, coefficients and a weight sum of 23. Exams and Library also assume the current track.
- [ ] Move curriculum-specific rules into validated profiles and keep the existing track as the legacy default.
- [ ] Use a synthetic second profile to test grade math, lesson seeding and exam filtering. Require sources before publishing real coefficients.

### A10 · Preserve study edits through short connection losses (implemented locally)

`app/planner.jsx` reports unsaved changes and warns before unload. Pending edits live in memory.
- [ ] Offer opt-in local draft recovery scoped to the signed-in user with clear pending and discard controls.
- [ ] Test offline reload, reconnect against a newer revision and switching accounts on a shared device. Clear sensitive drafts on sign-out.
