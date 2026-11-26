# Next session: Epics 85, 86, 88 (start 4:15 PM, 2026-11-26)

Paste this into a fresh Claude Code session (Opus) in `~/Dropbox/node/veneer`:

---

At 4:15 PM today (2026-11-26), start the next three Veneer epics, one at a time, each built by a Sonnet sub-agent in the background: Epic 85 (Verse: poetry and lyrics, `spec-epic-85-verse-poetry-and-lyrics.md`), then Epic 86 (Interactive Fiction / Ink, `spec-epic-86-interactive-fiction-ink.md`), then Epic 88 (Builder model evals, `spec-epic-88-builder-model-evals.md`). If it's before 4:15, schedule a one-time wakeup for 4:15 and wait; don't start early. Read AGENTS.md first (the status line says what's built). Report to me in plain words after each epic finishes, then start the next; stop after the third.

Give each Sonnet agent these hard rules:
- Read AGENTS.md, then its spec ("How to run this epic" first) and its lines in `sprint-status.yaml`. Build every story in its own session with the bmad-build approach; no sub-agents.
- One commit per story straight to main (Co-Authored-By trailer). Never push the Veneer repo.
- Per story: `npm run typecheck`, `npx eslint .`, `npx vitest run`, `npm run build && npm run build:fixtures`, then Playwright on only the specs it touched plus `tests/e2e/smoke.spec.ts`. The full `npx playwright test` (~29 min) runs once, on the last story, with output sent to a scratchpad file; read only its tail and report the final summary line exactly. Re-run failures alone with `--repeat-each=5` to sort flaky from real; fix real ones. Known flaky: prompts, zen-notebook, ai-apps-mixed, files-drop, vault-save, modes, click-lines, new-window, watcher-recursive (unit).
- No `pgrep -f` wait loops (they match themselves), no sleep loops.
- No paid model calls; never use the shell's `OPENROUTER_API_KEY` (there is no `.env`). Stand-in models only. (Epic 88 is about model evals: build it with fakes and leave any live run for me to approve.)
- Keep context small: pipe big output to files, read slices.
- Test plugins go in `tests/fixtures/installed-plugins/`; a new shelf plugin ships a HELP.md.
- Last story: Help, CHANGELOG What's New, punch list items moved to `punch-list-done.md` (or noted if partly done), `sprint-status.yaml`, `roadmap.md`, AGENTS.md status line, Try-out list at the top of `pending-review.md` (plain words, no story numbers).
- If the epic changes the API: `npm run sync:api`, then in `../veneer-api` `git push && git push --tags` (standing OK, veneer-api only), verify with `git fetch && git status -sb` and `git ls-remote --tags origin | tail -2`, and update `~/Dropbox/node/WORKSPACE.md`'s API versions line.
- Install at the end: `pgrep -lf Veneer.app` once; if nothing runs and the tree is clean, `npm run install:mac`; otherwise say so and don't install.
- Never touch `~/Dropbox/clients`.
- Final report under 300 words: what was built per story in plain words, commits, the Playwright summary line, flaky vs real failures, API push status, installed or not, and what's unbuilt or unverified.

After the three, remind me about the Try-out list at the top of `pending-review.md`.
