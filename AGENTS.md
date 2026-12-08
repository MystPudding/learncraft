# Maintaining Learncraft

Edit the distributable skill in `skills/learncraft/`. Keep `SKILL.md` as the concise entrypoint and keep links relative to the distributable folder. Update both READMEs for public behavior changes. Keep the two MIT license files identical.

Use original or explicitly redistributable gallery content. Keep private materials and raw transcripts out of the repository. Verify consequential medical claims against named sources and date clinical guidance. Keep public examples educational.

Run `python -B -m unittest discover -s tests -v` and `node tests/browser.mjs` from the repository root when relevant. Add or adjust a behavioral prompt and its observations if a routing or pedagogy change needs validation. Record the checks actually run. See the [evaluation guide](tests/evals/README.md).
