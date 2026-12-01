# SkinStudy

SkinStudy is a small, dependency-free Vietnamese web app for learning skincare fundamentals, an advanced 14-session syllabus, and research literacy. It is designed for both people learning personal skincare and Spa students, with clear boundaries between general education and medical advice.

## Run locally

Open `index.html` in a modern browser. For local storage and browser testing, use the included localhost-only server:

```sh
python3 server.py
```

Then open `http://127.0.0.1:8000`. The server deliberately returns 404 for paths in `dermatology books/`.

## MVP features

- A staged learning path from routine basics through common topics and research literacy.
- A detailed 14-session advanced curriculum with learning objectives, topics, case-based activities, assessments, and cited references.
- Searchable lesson library with references and source-type descriptions.
- Searchable catalog mapping all nine dermatology books to course topics, selected chapters, and sessions.
- Curated links to anatomy diagrams, dermatologist-made videos, clinical image galleries, and trusted patient-education articles, mapped to relevant course sessions.
- Short multiple-choice review quiz and spaced-repetition flashcards.
- Lesson and curriculum-session progress stored in the browser's local storage.
- Responsive layout and keyboard-focus styling.

## Content and safety

Lessons are educational and do not diagnose conditions, provide personalized treatment plans, certify professional competence, or grant a license to practice. The advanced curriculum intentionally replaces live procedures with case discussion and evidence appraisal. It does not teach skin extraction, injections, lesion removal, device operation, or procedural settings. U.S. FDA material is identified as jurisdiction-specific; learners must check current local rules and seek qualified clinical supervision for regulated activities.

References include public education and clinical guidance from the American Academy of Dermatology (AAD), safety information from the U.S. Food and Drug Administration (FDA), infection-control guidance from the Centers for Disease Control and Prevention (CDC), selected systematic reviews, and a mapped bibliography of the nine local books. Book editions range from 2009 to 2018 and are used for background; current recommendations are checked against newer sources.

The visual-learning links point to source pages from OpenStax, DermNet, AAD, CDC, and Cochrane. SkinStudy links to—not copies or embeds—their diagrams, videos, and clinical images. Image galleries are for learning descriptive features only, not self-diagnosis; check the original publisher's reuse terms before reproducing any media.

The app contains bibliographic details and original topic summaries, not copied book text. Do not deploy or upload `dermatology books/`. If publishing the site, deploy only the web app files listed below; the included local server blocks the source-book directory but is not a production hosting control.

## Optional AI study tutor

The “Gia sư AI” page uses Google's Gemini API through the local Python server. To enable it, create a Gemini API key in Google AI Studio and set `GEMINI_API_KEY` in the server process environment before starting `python3 server.py`; `GEMINI_MODEL` is optional and defaults to `gemini-3.8-flash`. The key stays on the server and is never placed in browser code. Without a key, the app clearly reports that the tutor is not configured.

The learner must explicitly consent before sending a question. The question, selected course context, and up to six recent chat messages are sent to Google's Gemini API. SkinStudy does not save the chat; provider-side processing is subject to Google's current data-use and retention policies. Do not enter personally identifying details, private health information, or images. The tutor is for general study only—it must not diagnose, prescribe, recommend personal treatment, or provide procedural instructions/settings. Use the same-origin local server; opening `index.html` directly does not enable the AI endpoint.

## Project files

- `index.html` — app shell and navigation.
- `styles.css` — responsive visual design.
- `app.js` — lessons, search, quiz, flashcard scheduling, and progress persistence.
- `curriculum.js` — the 14-session syllabus, assessment plan, safety boundaries, and source references.
- `book-sources.js` — original book-to-topic and book-to-session source map; no full-text content.
- `learning-resources.js` — curated visual, video, and reading links mapped to course sessions.
- `server.py` — localhost-only development server, source-book path protection, and optional AI proxy.
