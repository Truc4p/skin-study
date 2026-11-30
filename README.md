# SkinStudy

SkinStudy is a small, dependency-free Vietnamese web app for learning skincare fundamentals and research literacy. It is designed for both people learning personal skincare and Spa students, with clear boundaries between general education and medical advice.

## Run locally

Open `index.html` in a modern browser. For local storage and browser testing, you can also serve the folder with any static file server, for example:

```sh
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## MVP features

- A staged learning path from routine basics through common topics and research literacy.
- Searchable lesson library with references and source-type descriptions.
- Short multiple-choice review quiz and spaced-repetition flashcards.
- Lesson completion progress stored in the browser's local storage.
- Responsive layout and keyboard-focus styling.

## Content and safety

Lessons are educational and do not diagnose conditions or provide personalized treatment plans. They do not teach skin extraction, injections, lesion removal, device operation, or other procedures. Topics from the supplied Spa curriculum should be checked against reliable sources before being added; unsupported claims must not be presented as established evidence.

Starter references include public education materials from the American Academy of Dermatology (AAD) and PubMed, a biomedical literature search database. These are starting points for learning, not endorsements of every product or claim.

## Project files

- `index.html` — app shell and navigation.
- `styles.css` — responsive visual design.
- `app.js` — lessons, search, quiz, flashcard scheduling, and progress persistence.
