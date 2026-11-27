# Models that build plugins well

Veneer's Builder writes a skill or a plugin by talking it through in the chat, and the writer brings their own model. Not every model can do it: a plugin is a manifest, some JavaScript, and a help page that must all agree, and a weak model loses track of one of them. So Veneer tests models on the real Builder and keeps the result here and in the Builder's help.

## How a model is tested

Each model gets six tasks of rising difficulty, each a short request with exact names, through the real app, the real Builder skill, and the real chat tools. A fixed writer answers the Builder's questions the same way every time.

1. A skill called tighten that cuts the selected paragraph by about a third.
2. A plugin with a command that shows how many paragraphs the open document has.
3. A plugin with a side panel that lists the open document's headings and goes to one when clicked.
4. A plugin with a selection-box tool that changes the selected text to title case, with no model.
5. A plugin that adds a project type with a folder and a setting.
6. A plugin with a command that runs `git` and shows the last commit's message.

Every task is scored by five mechanical checks, never by another model: the files are on disk, the same check the Builder runs itself comes back clean, the code type-checks (plugins), the plugin loads from its folder (a skill is listed once trusted), and it does what was asked. All five is a pass. Files and a clean check with one of the others failing is partial. Anything less is a fail.

The verdict for a model: **Recommended** passes five or six tasks, **Good for small plugins** passes tasks 1 and 2 and three or more in all, and **Not recommended** is the rest. Models that were not run are left out, never guessed.

## Recommended models

The table is waiting on the first live test run, so for now it is empty.

<!-- builder-models:start -->

No models have been tested yet.

<!-- builder-models:end -->

## Running the evals

This is for anyone with the Veneer source. The run spends real money on OpenRouter, so it prints an estimate first, asks, and stops at a cap.

1. Edit `scripts/builder-eval/models.json` to change the models (each id must be an OpenRouter slug).
2. Put `OPENROUTER_API_KEY=...` in the repo's `.env` file. The key stays in the runner, which forwards the app's requests; the app never holds it.
3. `npm run eval:builder` (add `-- --budget 5`, `--models a,b`, `--tasks 1,2`, or `--runs 2` as needed). Read the estimate and answer y.
4. The report lands in `_bmad-output/evals/builder/` as a dated Markdown and JSON pair.
5. `npm run eval:builder:table` rewrites the table above and the one in the Builder's help from the latest report, then `npm run docs:api` copies the guide into the Builder's references.

`npm run eval:builder -- --dry-run` checks the harness with a scripted stand-in model, no key, and no cost.
