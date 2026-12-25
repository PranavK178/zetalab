
# ZetaLab

**An adaptive mental arithmetic training platform built to improve speed, accuracy, and long-term recall.**

ZetaLab is an offline-first mental arithmetic trainer inspired by [Arithmetic Zetamac](https://arithmetic.zetamac.com/). Unlike traditional arithmetic drills that emphasize repetition and raw scores, ZetaLab uses individual performance data to identify weaknesses, personalize practice, and track improvement over time.

Built entirely with vanilla JavaScript, HTML, and CSS, ZetaLab runs locally in the browser without a backend, external dependencies, or API keys.

## Features

### Benchmarking
- Standard two-minute arithmetic benchmarks with automatic answer submission.
- Unbiased problem generation for consistent performance measurement.
- Historical tracking of scores, response times, and accuracy.

### Adaptive Training
- Personalized practice based on response latency, mistakes, and retention.
- Dynamic selection of multiplication and division fact families.
- Corrective feedback, spaced reviews, and targeted recall exercises.
- Distinction between self-reported direct recall and calculation.

### Structured Daily Practice
- **Cold Retention Check:** Evaluate retention before reviewing material.
- **Recall Tutor:** Strengthen weaker arithmetic facts through targeted retrieval practice.
- **Strategy Lab:** Develop more efficient approaches to mental calculations.
- **Mixed Transfer:** Apply practiced skills across varied problems.
- **Classic Benchmark:** Measure performance under standard timed conditions.

### Performance Analytics
- Benchmark performance and longitudinal progress.
- Response latency and arithmetic accuracy.
- Retention, transfer, and estimated fact mastery.

### Privacy and Portability
- Browser-local data storage.
- JSON import and export for backups and migration.
- No accounts, server-side storage, or external services required.

## Technical Overview

| Component | Technology |
|---|---|
| Frontend | HTML5, CSS3, Vanilla JavaScript |
| Persistence | Browser Local Storage |
| Data Portability | JSON |
| Testing | Node.js Test Runner |
| Deployment | Static Hosting / GitHub Pages |

## Getting Started

No installation or build step is required.

Open `index.html` directly in your browser or start a local development server:

```bash
python3 -m http.server 8765
```

Navigate to:

```text
http://localhost:8765
```

Training progress persists locally when using the same browser profile and origin.

## Learning Methodology

ZetaLab's training system draws on established principles from cognitive and learning science:

- **Retrieval practice:** Strengthening memory through active recall.
- **Spaced practice:** Revisiting material across time to support retention.
- **Corrective feedback:** Addressing errors before they become reinforced.
- **Successive relearning:** Reinforcing previously learned material through repeated successful retrieval.
- **Adaptive practice:** Prioritizing weaker arithmetic facts using individual performance signals.

The goal is to move beyond repetitive drilling toward a more personalized and measurable training experience.

ZetaLab's specific timing thresholds, scheduling heuristics, and mastery criteria are experimental adaptations of these principles. They have not been independently validated as guarantees of competitive arithmetic performance improvement.

Response latency includes reading and typing time, and self-reported recall is a subjective measure.

## Testing and Validation

With Node.js 20 or newer installed, run:

```bash
node scripts/validate.mjs
node --test tests/core.test.mjs
```

Tests execute the application's domain logic using an isolated storage and DOM harness. Full browser interaction, accessibility, and long-term training effectiveness require separate validation.

## Deployment

ZetaLab can be hosted on GitHub Pages or any static hosting service.

For GitHub Pages, navigate to **Settings → Pages**, select **Deploy from a branch**, and configure the `main` branch with `/ (root)` as the source.

To migrate existing training progress, export your data from the previous instance and import it into the deployed application.

## Project Background

ZetaLab originated as a personal tool for improving mental arithmetic performance through data-driven, adaptive practice.

ZetaLab is an independently developed project and is not affiliated with Arithmetic Zetamac.
