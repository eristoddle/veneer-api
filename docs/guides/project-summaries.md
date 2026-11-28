# Projects and project summaries

The writer keeps a list of their projects, and a plugin can summarize a project of its own type for a card or a dashboard across projects. Added in API 0.91.0; `api.projects.reports` in 0.92.0.

## The list

The list lives in the app (`userData/projects.json`), never in a project folder, and holds each project's opaque id, its folder, and the writer's own group and color. A plugin sees names and ids, never paths. Main shows the folder picker and opens the folder. Because the list names the writer's projects (often their clients), a plugin that uses `api.projects` says `"needs": ["projects"]` in its manifest (the install warning reads "See and change your list of projects"); without it every call except `registerSummary` rejects `projects/undeclared`.

```ts
const all = await api.projects.list()            // ProjectListEntry[]: id, name, type, typeTitle, group, color, missing, isCurrent
const added = await api.projects.add()           // main shows the picker; null if canceled
await api.projects.update(added!.id, { group: 'Clients', color: 2 })
await api.projects.open(added!.id, { newWindow: true })
api.projects.onChanged(() => void api.projects.list())
```

- `addCurrent()` lists the window's own project. `addFromRecent()` offers the recent folders that are not listed (each a name and an opaque id) and `addRecent(id)` lists one.
- `remove(id)` takes the project off the list and never touches the folder. `reveal(id)` shows it in the file manager.
- `color` is a card label color number 1 to 6 (`--vn-label-1` to `--vn-label-6`).
- An id that is not in the list rejects `projects/unknown`.

## A summary

A summary is declared in the manifest (AD-5) and its handler attached in code:

```json
{ "contributes": { "projectSummaries": [{ "id": "my-plugin:summary", "projectType": "my-plugin/notes" }] } }
```

```ts
api.projects.registerSummary('my-plugin:summary', async (reader, { today }) => {
  const files = await reader.list()
  return { figures: [{ label: 'Files', value: files.length, unit: 'count' }] }
})
```

The handler runs for each listed project whose type is `projectType` or a type that extends it, for plugins that are on and not turned off in that project's `.veneer/plugins.json`. The plugin is activated for this even in a window whose own project is another type; only the summary handler runs, and no surface of the plugin shows. A handler that throws, returns data that is not a `ProjectSummary`, or runs longer than `PROJECT_SUMMARY_TIMEOUT_MS` (10 seconds) gives that project a "Couldn't summarize" note naming the plugin. It never breaks the dashboard and never counts as the plugin failing.

## The reader

The handler gets a `ProjectReader`: read-only and scoped to that one project's folder, through main.

- `list()`: every readable file (markdown, text, CSV, JSON, YAML, TOML), sorted by path, with its size and modified time.
- `read(path)`: the text, with `\n` line endings. A file over `PROJECT_READER_MAX_BYTES` (1 MB), a kind the reader does not read, or a missing file rejects `projects/unreadable`.
- `query({ frontmatter, tag, limit })`: markdown files whose frontmatter or tags match, answering as `api.vault.query` does.
- `..`, absolute paths, hidden folders (`.veneer` among them), links, and `node_modules` reject `projects/outside` or are never listed.
- A run reads at most `PROJECT_READER_MAX_FILES` (2,000) files. Past it `read` rejects `projects/too-many` and the summary is marked `partial`.

There is no write, no watch, and no way to another project. The reader exists only for the length of the call.

## What a summary says

Plain data the kernel draws (AD-4):

- `figures`: `{ label, value, unit }` with `unit` one of `money`, `hours`, `words`, `count`, `days`, `rate`. Shown on the project's card.
- `months` (optional): `{ series, values: { 'YYYY-MM': number }, unit }`, one series per payer or measure. Feeds the month table and chart.
- `due` (optional): `{ title, due: 'YYYY-MM-DD', group?, open }`, with `open` a path in that project.
- `partial` (optional): true when the plugin could not look at everything. Say so rather than dropping rows silently.

Every project also shows generic numbers that main counts, not a plugin: its type, markdown documents, words, and last edited. Counts follow the vault's ignore rules, are cached per file by modified time, and stop at 20,000 files ("20,000+").

## Reading the summaries (a dashboard across projects)

`api.projects.reports({ refresh? })` (API 0.92.0, needs `needs: ["projects"]`) returns one `ProjectReport` per listed project: the project's list entry, its generic `counts` (`documents`, `words`, `lastEdited`, `capped`; null when the folder is gone), and an `items` entry for each summary the kernel ran, with the plugin's `summary` or a `note` ("Couldn't summarize (Plugin)") when it failed. Results are cached until a project changes; `refresh: true` runs everything again. The Projects plugin's dashboard is built on it: a plugin draws what it likes from the plain data, in a modal or on a page, and never gets a path.

## Testing a summary

The fake host takes `projects` (each with `files`, text by relative path) and `runSummary(id, projectName, today?)` runs your handler against a fake reader with the same path rules, size cap, and read cap, and refuses a malformed answer:

```ts
const host = createFakeHost(manifest, entry, {
  projects: [{ name: 'Pepper', type: 'my-plugin/notes', files: { 'log.csv': 'a,b\n1,2\n' } }]
})
await host.load()
const summary = await host.runSummary('my-plugin:summary', 'Pepper', '2026-03-01')
```
