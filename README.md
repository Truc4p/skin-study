# SkinStudy

SkinStudy is a small, dependency-free Vietnamese web app for learning skincare fundamentals, an advanced 14-session syllabus, and research literacy. It is designed for both people learning personal skincare and Spa students, with clear boundaries between general education and medical advice.

## Run locally

Open `index.html` in a modern browser. For local storage and browser testing, you can also serve the folder with any static file server, for example:

```sh
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## MVP features

- A staged learning path from routine basics through common topics and research literacy.
- A detailed 14-session advanced curriculum with learning objectives, topics, case-based activities, assessments, and cited references.
- Searchable lesson library with references and source-type descriptions.
- Short multiple-choice review quiz and spaced-repetition flashcards.
- Lesson and curriculum-session progress stored in the browser's local storage.
- Responsive layout and keyboard-focus styling.

## Content and safety

Lessons are educational and do not diagnose conditions, provide personalized treatment plans, certify professional competence, or grant a license to practice. The advanced curriculum intentionally replaces live procedures with case discussion and evidence appraisal. It does not teach skin extraction, injections, lesion removal, device operation, or procedural settings. U.S. FDA material is identified as jurisdiction-specific; learners must check current local rules and seek qualified clinical supervision for regulated activities.

References include public education and clinical guidance from the American Academy of Dermatology (AAD), safety information from the U.S. Food and Drug Administration (FDA), infection-control guidance from the Centers for Disease Control and Prevention (CDC), and selected systematic reviews. These are starting points for learning, not endorsements of every product or claim.

## Project files

- `index.html` — app shell and navigation.
- `styles.css` — responsive visual design.
- `app.js` — lessons, search, quiz, flashcard scheduling, and progress persistence.
- `curriculum.js` — the 14-session syllabus, assessment plan, safety boundaries, and source references.
