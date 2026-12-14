# Reconstructed development history

The source revisions come from the original ZetaLab archived GitHub handoff, which contains four genuine privacy-cleaned development snapshots. The final `index.html` is byte-identical to the public-ready final app in that handoff.

The commit dates were intentionally staged across December 8–14, 2026, using Git's author and committer timestamp environment variables. They are reconstructed dates, not verified original coding dates. Each snapshot is a substantive revision; tests, validation, CI and documentation are actual new additions. A neutral development author is used rather than guessing a verified GitHub identity.

The user's personal training backup and private preloaded HTML were not included. The public app starts with an empty seed. Each early snapshot starts with empty event/run arrays. No app UI, storage key, or training behavior was modified for this handoff.

Inspect the dates:
```sh
git log --reverse --format='%h %aI %cI %s'
```

Run validation and tests:
```sh
node scripts/validate.mjs
node --test tests/core.test.mjs
```
