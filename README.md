# ZetaLab

An offline-first, adaptive mental arithmetic trainer inspired by the two-minute game [Arithmetic Zetamac](https://arithmetic.zetamac.com/). Built with vanilla JavaScript, HTML and CSS. No backend, API keys or build step required.

## Features

- Unbiased two-minute benchmarks with automatic answer submission.
- Daily training: cold retention check, recall tutor, strategy lab, mixed transfer and classic benchmark.
- Adaptive selection of multiplication/division fact families using response times and error signals.
- Explicit study, corrective feedback, spaced reviews and self-reported recall versus calculation.
- Analytics for benchmark progress, latency, retention, transfer and mastery.
- Browser-local progress with JSON import and export.

## Run locally

Open `index.html` in a browser or run a local web server from this directory:

```sh
python3 -m http.server 8765
```

Visit `http://localhost:8765`. Use the same origin and browser profile to retain local progress.

## Deploy to GitHub Pages

In the GitHub repository, go to Settings → Pages and select Deploy from a branch, `main`, `/ (root)`. The app is static. Progress stays in each visitor's own browser, not in this repository. Export from the old version and import into the deployed copy to migrate your own progress.

## Learning approach and limitations

The tutor uses retrieval practice, corrective feedback, spaced practice and successive relearning. Its timing thresholds, fact-selection heuristics and mastery rules are experimental adaptations, not validated guarantees of competitive score improvement. Response latency includes reading and typing; self-reported recall is not an objective measure of memory retrieval.

This project is independently developed and is not affiliated with the original Zetamac game. The current public version is a privacy-cleaned adaptation of the original personal trainer. It starts with empty training history.

## Development checks

Run with Node.js 20 or newer:

```sh
node scripts/validate.mjs
node --test tests/core.test.mjs
```

The tests execute the app's actual domain logic in an isolated storage/DOM harness. Browser interaction, accessibility, and long-term training outcomes require separate validation.

Commit history was reconstructed from four archived privacy-cleaned versions plus packaging, documentation, and validation work; its dates are staged and are not a record of actual work times.
