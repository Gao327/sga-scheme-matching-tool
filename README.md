# SGA Scheme-Matching Decision Support Tool

A polished local-only MVP for Silver Generation Office / service-learning volunteers who need help matching observed senior needs to potentially relevant support schemes or referral categories.

The app is deterministic and explainable. It keeps all senior profile inputs in React component state only, does not include personal-identifier fields, does not use browser storage, and does not call external APIs.

## Open Without Installing Anything

Use one of the release options:

1. Open the hosted web app in a browser.
2. Or download the release zip, unzip it, and double-click `SGA Scheme-Matching Tool.html`.

The offline HTML version runs locally in the browser. No terminal, account, installation, internet connection, backend, or database is required.

## Run Locally

For development:

```bash
npm install
npm run dev
```

For a production build:

```bash
npm run build
```

## What The MVP Does

- Captures non-identifying visit context such as age group, language, housing, CHAS status, and observed concerns.
- Detects need categories from deterministic TypeScript rules.
- Shows triggered recommendations with why they may be relevant, information still needed, suggested next steps, source names, update dates, and disclaimers.
- Generates a non-authoritative volunteer action script that avoids claiming eligibility.
- Provides reset and print-summary actions.
- Includes a small Prototype Annex View for assignment documentation.

## Release Packaging

Build the normal web app and the click-to-open offline package:

```bash
npm run package:release
```

This creates `release/sga-scheme-matching-tool-v1.0.0.zip` containing:

- `SGA Scheme-Matching Tool.html`
- `README-FIRST.txt`

## Limitations

- Rules must be verified and maintained by official agencies.
- Borderline cases require human follow-up.
- The app should not replace official eligibility assessment.
- No personal data should be stored in the MVP.
