# Claude Code handoff — ZetaLab

You have the public-ready ZetaLab v4 static app and a reconstructed nine-commit Git history, derived from the four real archived versions. The final app source is unchanged from the sanitized earlier handoff.

1. Read README.md and docs/HISTORY.md. Inspect the Git log, including author and committer dates.
2. Do not recreate or re-date the existing milestone history. It has already been staged.
3. Run `node scripts/validate.mjs` and `node --test tests/core.test.mjs`. These passed in the packaging environment. The test harness covers arithmetic, empty seed, daily plan sequencing, review eligibility, benchmark filtering, family selection, and recall thresholds. It is not an end-to-end browser test.
4. Open index.html locally or run a simple static server and check the actual browser workflows: classic timed practice, daily plan, mastery tutor, data export/import, analytics and mobile layout. Make any necessary fixes in meaningful new commits.
5. Keep the app's storage key, original scoring and current training logic unless the user asks for changes. Avoid unnecessary rewrites, dependencies or excessive comments.
6. Never commit personal event histories, training data JSON, browser backups or private preloaded HTML. The public version starts empty and supports optional local JSON import.
7. Use the user's verified GitHub name/email for future commits. The reconstructed history currently uses a placeholder author. The dated timeline was deliberately reconstructed and must not be described as actual historic coding activity.
8. Stop before publishing so the user can review. Do not overwrite a nonempty or shared remote branch.

## Reusable prompt for other projects

Inspect the supplied project and any real previous versions. Construct a clean, self-contained Git repository with a staged history of meaningful milestones rather than a single bulk commit. Each commit must contain a real source, test, documentation, or configuration change. Preserve the final app and data compatibility; keep private records and credentials outside Git. If author and committer dates are requested, use the Git environment variables on an unpublished local branch, choose a date range and distinct timestamps as directed, and identify the timeline as reconstructed. Run the available tests, accurately document what was not tested, produce a Git bundle containing the complete history, verify cloning the bundle, and include a handoff guide. Do not push anything without approval.
