# Cabin Crew Academy

Mobile-first Next.js learning app for B2-level international cabin crew preparation.

This is an independent study tool for Emirates-style preparation. It does not use official airline logos, official manuals, or claim to be official training.

> This app is for vocabulary and preparation only. Always follow official airline training, aircraft manuals, and instructor guidance.

## What is included

- Dashboard with days until October 21, today mission, weekly plan, badges, weak areas, and Dubai readiness score.
- Learn section with tracks, modules, lessons, mini quizzes, and completion tracking.
- Advanced MVP flashcards with B2/C1 aviation, aircraft systems, medical, safety, service recovery, security, and training-room vocabulary.
- Phrase bank with listen and pronunciation practice when supported by the browser.
- 50 MVP quiz questions with multiple question types, hints, validation, and saved scores.
- 20 listening exercises using Web Speech API speech synthesis.
- 15 scenarios with checklist validation and model answers.
- Aircraft familiarization for Airbus A380 and Boeing 777 using simple project-owned SVG diagrams.
- Day in the Life simulator.
- Interview coach with 12 STAR-guided questions.
- 30-question MVP final exam.
- LocalStorage progress and PWA basics.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Quality checks

```bash
npm run lint
npm run build
```

## Deploy

Deploy to Vercel as a standard Next.js project. No environment variables are required.

## Scaling content later

The app currently seeds MVP content only. The data files and typed models are designed to expand later to 500+ flashcards, 300+ quiz questions, 50+ scenarios, and a 100-question final exam.
