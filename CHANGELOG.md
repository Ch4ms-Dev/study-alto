# Changelog

## Unreleased

- Prepared the 11.3 source for GitHub. Added a paper coverage report, documentation checks, a curriculum issue form and a release checklist. Updated package metadata and contributor links. No app or database changes.

## 11.3 · 27 December 2026

- 22 full lessons for semester 1 (maths, physics-chemistry, SVT): definitions, results, worked examples, tips and traps, in `app/cours.mjs`. They are original texts that follow the plan of the course PDFs; no page is copied. Semester 2 keeps its summary. No teacher has checked them.

## 11.2 · 27 December 2026 (live)

Includes 11.1.

### Added
- Step-by-step corrections for 58 of the 76 national papers, as PDF files served by the site: 2017 to 2026 for the three subjects, and the 2016 normal papers in maths and physics-chemistry. Each question has its points, its method and its result. They are written by an AI and not checked by a teacher; each PDF says so. Run `npm run papers` for the remaining papers.
- Exercises for each lesson: series and quizzes from other sites, then national papers with a correction. The exam page suggests what to practise and says why.
- Points of each exercise, a mark out of 20 added up from the parts, and a page on how papers are graded.
- Lab: a scientific calculator, and one circuit tool for RC and RL with a double switch, units, typed values, energy and current curves, and a curve to compare with.

### Changed
- Formulas are typeset everywhere: lesson pages, cards, quizzes, the lab and typed functions.
- The coach answers small talk, says when it did not understand an exercise, and offers exercises.
- The ministry's marking guides are no longer offered as corrections, because they rarely explain the method.

### Not switched on
- A coach that answers through Cloudflare Workers AI is written and tested with a stand-in model only. Without the AI binding the site never offers it.

### Database
- No change. A study log can carry the address of an exercise set, and an attempt can carry the points of each part.

## 11.1 · 25 December 2026 (went live with 11.2)

### Added
- National papers: record one exercise instead of the whole paper. Choose its number, its lesson and the minutes, then mark it as done. The minutes count as study time, the paper lists the exercises done, and removing one removes its study log too.

### Database
- No change. Papers in the plan gained an optional `exercises` list.

## 11 · 25 December 2026 (live)

### Changed
- The coach is a conversation. It opens on four choices: explain the lesson, ask me questions, help me with an exercise, show me real Bac papers. Explanations and methods come one step at a time. Subject, lesson, answer settings and notes are behind one button at the top.
- Lessons follow the chapter names and order of the Sciences Physiques programme, checked against the AlloSchool course pages and the 2015 physics-chemistry exam framework. Lessons go from 194 to 132: maths 17 to 12, physics-chemistry 32 to 28, SVT 15 to 13, English 40 lessons to 10 units, philosophy 27 to 9 and French 14 to 11. Arabic and Islamic Education keep their number and get corrected names.
- A saved plan moves to the new chapters when it is opened. Notes, logs, events, exams, mistakes, files and cards follow. A joined chapter counts as finished only when all its former lessons were finished.
- A chapter with several parts shows each part on its page.
- A lesson marked finished with exercises still open now says so on its card.

### Fixed
- Signing out works when the last change was refused. The student can download a backup, sign out and lose the change, or stay. Without a connection the device can be locked, and signing out finishes later.
- Offline copies are kept per account. When the browser has no room, an out-of-date copy is removed instead of being opened later.
- When two devices change the same thing, the student chooses which version to keep.
- Backups are checked field by field before anything is replaced, and a backup that would not fit on the server is refused.
- Messages say why a save failed: size, connection, server or expired session.
- The lab says that zeros are estimates and recognises a curve that touches the axis.
- The 2027 national exam dates say "to be confirmed". The only source found is a private site.
- `npm run lint` works and runs in CI.

### Database
- No change.

## 10 · 25 December 2026 (live)

### Added
- The home page shows a mountain you can touch. The sky follows the time of day and each camp says how many lessons lead to it. Altitude is the share of finished maths, physics-chemistry and SVT lessons times 4,167 m (Toubkal).
- One question on the home page, from lessons already started. A wrong answer becomes a flashcard for tomorrow.
- Shortcuts to the quiz, the lab, the coach and the national papers.
- The matching lab tool opens inside the lesson.
- Finishing a lesson shows the metres gained.
- Twelve new lesson drawings, plotted from the real functions.
- A picture when the site's link is shared, and a new app icon. docs/brand-guidelines.md holds the design rules.

### Changed
- New look: Bricolage Grotesque lettering, plain cards that go down when pressed, yellow only for "you are here" and "do this next".
- Lessons are cards with a drawing and a progress bar. The class's current lesson comes first.
- National papers are grouped by year. Subject and lesson stay visible; year, session and status are under "More filters".
- Arabic is no longer offered as an interface language, at the owner's request. A device set to Arabic gets French. The translation file and its tests are kept.

### Fixed
- The Programme page showed the subject name in English.
- The box that finishes a lesson has a 44 px touch zone.
- The phone's top bar follows the theme.

### Removed
- Unused fonts (DM, Jakarta, Nunito, the former serif) and their licences.

### Database
- No change.

## 09 · 25 December 2026 (preview candidate, not live)

### Added
- Lab with eight tools: function grapher, recursive sequences, RC and RL circuits, RLC oscillations, projectile, radioactive decay, acid-base titration, genetic crosses. Lessons that match a tool link to it.
- "My day changed" on the home page: use 10, 20 or 40 minutes, or move the rest of today to free times this week, with undo.
- Test preparation: choose the lessons in a test and spread them over free time before it.
- Mixed quiz, weekly recap, personal notes on lessons.
- Alto mountain on the Progress page. It moves only when a lesson and its exercises are finished.
- Automatic theme that follows the device.

### Changed
- A first visit uses the device language when it is French or Arabic.

### Fixed
- The phone header no longer overflows in French and Arabic.
- Every page button in an area is visible on a phone.
- Formulas in the flashcard list are drawn instead of shown as code.
- Long titles no longer push a window's close button to the next line.

### Database
- No new migration. 09 needs 0005, like 08.

## 08 · 25 December 2026 (local release candidate, not deployed)

### Added
- Lesson pages for 64 maths, physics-chemistry and SVT lessons, with 261 flashcards.
- Ways to learn on each lesson: listen, quick quiz, matching game, explain aloud, colour a diagram, print.
- Photo reading in the coach, on the device, for printed French and Arabic.
- Coach answers from the lesson summary when the student has no matching note.
- Mistake notebook, catch-up plan, restart after an absence, first-visit setup.
- Pomodoro rounds, focus mode, reminders, calendar alarms, study room.
- Month view, a colour per subject, 22 new subject drawings, Anki and Quizlet text import.

### Changed
- Navigation has five areas: Today, Plan, Learn, Exams, Me.
- The home page leads with one path of three steps. Details are folded.
- The French and Arabic front page is written by the server.
- The microphone is allowed for this site only, for local voice recording.

### Database
- Migration `drizzle/0005_study_room.sql` adds one column. Apply it before deploying.

## 07 · 25 December 2026 (local release candidate, not deployed)

### Added
- French, English and Arabic interface with right-to-left layout.
- Continuous assessment calculator with editable weights. Its result can feed the Bac estimate.
- Revise page: flashcards with SM-2 spacing and a focus timer that survives a refresh.
- Progress page: readiness, activity, planned and studied time, recent marks.
- Exam papers: save, record attempts, 3-hour timer, topic frequency.
- National exam countdown, missed-session rescheduling and sections that can be hidden.
- Search across lessons, papers, files and cards.
- Undo after deletions. Backup and restore. Calendar and CSV export.
- Password change and account deletion.
- Installable app and an optional offline copy.

### Changed
- Edits made on two devices are merged instead of asking the student to discard one.
- The planner loads separately from the front page, and the artwork is much smaller.
- New passwords that are easy to guess are refused. Existing passwords keep working.

### Fixed
- Small touch targets, right-to-left layout problems and duplicate field ids.

No database migration.
