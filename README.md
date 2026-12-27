# Study Alto

[![MIT license](https://img.shields.io/badge/license-MIT-176447)](LICENSE) ![Node.js 24](https://img.shields.io/badge/Node.js-24-234438) [![Release 11.3](https://img.shields.io/badge/release-11.3-344668)](CHANGELOG.md)

A study planner for Morocco’s 2ème Bac Sciences Physiques students. Fit revision around classes, find a past paper for a difficult lesson, then record how practice went.

[Live app](https://study-alto.bac-pc.workers.dev/) · [Contributor guide](CONTRIBUTING.md) · [First contributions](ROADMAP.md) · [Security](SECURITY.md) · [Issues](https://github.com/Ch4ms-Dev/study-alto/issues)

Version 11.3 includes 22 full first-semester lessons and 58 worked solutions across 76 national papers. The French and English interface serves students in the Moroccan 2ᵉ Bac Sciences Physiques track. The full lessons and worked solutions have not been checked by a teacher. Treat AI-generated solutions as study aids and compare them with official marking guidance.

The live app stores real accounts. Use a local copy for experiments, bug reports and automated tests.

![Home page with the interactive revision preview](docs/images/home.png)

## From timetable to exam practice

- **Plan a week.** Add classes, recurring commitments, exams and deadlines. Adjust study suggestions to available time and energy.
- **Track understanding.** Mark lessons and exercises separately. Log confidence, scores and study time to guide the next review.
- **Find material.** Filter Moroccan exam links by year, session, lesson and subject. Organize PDFs, DOCX files, text and photos by subject.
- **Practise.** Search passages in notes or try guided practice. The optional coach runs Qwen2.5 in a browser worker. First use may require a large download and substantial memory.
- **Estimate grades.** Combine weighted national marks with school and regional results, calculate continuous assessment and work backwards from a target.
- **Remember.** Review flashcards with spaced repetition and run a focus timer that survives a refresh.
- **Learn a lesson.** Each core lesson has a summary, a method, a common trap and questions. Listen to it, take a quiz, explain it aloud or colour its diagram.
- **Ask about a photo.** The coach reads printed French and Arabic from a photo on the device. The photo is not uploaded.
- **Experiment.** Plot functions, change a circuit, throw a projectile, date a sample, titrate an acid or cross two genotypes in the lab.
- **Catch up.** Turn earlier lessons that are still open into a plan, and keep mistakes in a notebook that brings them back.
- **See progress.** Readiness, study time and marks come only from your own logs, with the formula shown.
- **Use your language.** The interface is available in French and English.
- **Work offline.** Install the app and, if you choose, keep a copy of your plan on your device.
- **Study with friends.** Members see nicknames and progress. Each person can opt in to sharing weekly minutes. Invite codes should stay private.

![Daily briefing, energy controls and weekly schedule on a fresh local account](docs/images/planner.png)

## Run locally

Use Linux, Git, Node.js 24 and npm. The package declares Node 22.19+ and CI targets Node 24. For a ZIP, extract the archive, open a terminal next to `package.json` and start at the npm commands. To contribute, substitute your fork URL below.

```sh
git clone https://github.com/Ch4ms-Dev/study-alto.git
cd study-alto
npm ci --ignore-scripts
npm run setup
npm start -- --port 8788
```

Open [127.0.0.1:8788](http://127.0.0.1:8788/), choose **Get started for free** and create a disposable local account. Use a unique passphrase of at least 15 characters. No Cloudflare account, API keys or environment file required. [.env.example](.env.example) documents optional tooling settings.

Setup builds the Worker and applies pending SQL migrations to local D1. For later starts, repeat the start command. After source changes stop the server, rerun setup and restart. Keep the server on loopback. Local accounts, files and plans persist under ignored `.wrangler/state`.

**Upgrading an older preview?** The original ZIP ran SQL manually without a migration ledger. Keep that checkout intact and use a fresh directory for these instructions. If you see “table already exists”, check for older local state before retrying. Never delete a database that contains work you need.

## How it fits together

| Layer | Entry points | Responsibility |
| --- | --- | --- |
| React interface | [page](app/page.tsx), [planner](app/planner.jsx), [account](app/account.jsx) | Welcome, authentication and study views |
| Study logic | [engine](app/engine.mjs), [weekly](app/weekly.mjs) | Scheduling, progress, grade calculations and weekly totals |
| Learning resources | [library](app/library.jsx), [tutor](app/tutor.jsx), [worker](public/tutor-worker.js) | Browser extraction, search and model inference |
| HTTP and storage | [client](app/client.js), [route](app/api/store/route.ts), [service](app/api/store/service.js) | Session checks, revision-aware saves, attachment chunks and group sharing |
| Runtime | [Vite config](vite.config.ts), [Worker](worker/index.ts), [SQL](drizzle/) | vinext builds a Cloudflare Worker with a D1 binding named DB |

Local inference does not make the planner offline. Saving a plan or importing notes sends data to the configured Worker. Use synthetic documents in development.

## Contribute

Start with the [roadmap](ROADMAP.md) and [contribution guide](CONTRIBUTING.md). To find a paper that needs a solution, run `npm run papers`. To report a mistake, include the subject, year, session, question and your reasoning. Keep student information private.

Run `npm test` for unit, weekly and local API checks. After setup, run `npm run test:built` to exercise the compiled Worker. See [community standards](CODE_OF_CONDUCT.md), [release notes](CHANGELOG.md) and the [publication checklist](docs/RELEASE.md).

## License

Study Alto was developed with Codex. The [MIT License](LICENSE) applies to the rights Ch4ms-Dev (formerly It0kY) holds in the original code. See [third-party notices](THIRD_PARTY.md) for bundled software, fonts and external resources.
