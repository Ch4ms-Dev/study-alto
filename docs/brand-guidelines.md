# Study Alto brand guidelines

The idea: a trail map of the Atlas. The student is climbing; the app shows where they are and the next sign to follow.
The code is the source of truth: `app/trail.css` (look), `app/globals.css` (themes), `app/lang/` (words).

## Logo

- `public/favicon.svg` is the mark: an A made of slopes. Never redraw, stretch, outline or tilt it.
- `public/icon.svg` is the app icon: ink mark on waymark yellow. The PNG icons are made from it.
- Beside the name, leave 8 px. Around it, leave at least half the mark's height. Smallest width: 24 px.

## Colour

| Name | Value | Use |
|---|---|---|
| Waymark yellow | `--flag` #ffc21a | Only "you are here" and "do this next" (and the app icon) |
| Ink on yellow | `--onflag` #17181a | All text on yellow (11:1) |
| Paper / ink | `--paper`, `--inkc` | Everything else; each theme changes these two |

Yellow on white is 1.6:1: never use it for text or for information shown by colour alone.

| Theme | Paper | Ink | Contrast |
|---|---|---|---|
| Paper | #ffffff | #000000 | 21:1 |
| Night | #14161a | #f1ede4 | 15:1 |
| Zellige | #f3efe3 | #08342f | 11:1 |
| Sea | #eef4f8 | #0a2c52 | 12:1 |
| Dusk | #f7ece2 | #3a1638 | 13:1 |

Subject colours (`.c0` to `.c5`) appear only on a lesson's drawing and progress bar. Cards themselves stay plain. A student can turn the colours off, so the name of the subject is always written.

## Type

- Bricolage Grotesque for everything, 750 to 800 for titles and 400 to 600 for reading.
- A French word never breaks in the middle: check "Mathématiques", "Échauffement" and "intermédiaires" at 320 px.
- Page title 29 to 56 px, section 26 px, text 16 px.

## Shapes and movement

- Sections are separated by a 2 px ink rule. Things you tap are plain cards with a thin edge that go down when pressed.
- One yellow button per screen: the next step.
- The mountain on the home page is the only illustrated colour scene. Its sky follows the time of day and each camp can be tapped.
- Contour lines (`public/topo.svg`) appear only behind the next step and on the share picture.
- Lesson drawings are plotted from the real function or phenomenon.
- Motion answers something the student did. It stops when the phone asks for reduced motion.

## Voice

Talk like an older student who passed the exam: direct, calm, precise.

- French uses "tu". Short sentences. Verb first on buttons ("Commencer", "Ouvrir la leçon").
- No exclamation marks, emoji, guilt or invented praise.
- Numbers come from the student's own data, and the calculation is explained nearby.
- One word per thing: *leçon*, *séance*, *bilan*, *sujet national*; a lesson is *terminée*.

| Say | Not |
|---|---|
| 2 cartes à réviser | Allez, tu peux le faire ! |
| Reprends cette leçon en premier | Tu es en retard |

## Check before shipping

Yellow used only for position or next step; text contrast at least 4.5:1; tap areas 44 px; French and English; all five themes; 320 px wide.
