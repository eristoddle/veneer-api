# Saving reports

Some results take time or money to make: an AI detector's score, an editor's read of a chapter, a continuity check. `api.reports` keeps each run, per document, in the open project, so closing the app loses nothing and the writer can run, edit, and run again, and compare. Added in API 0.94.0.

## Declare it

A plugin says it uses saved reports in its manifest, the way it declares `projects` or `sourceFolders`:

```json
{
  "id": "ai-detector",
  "name": "AI Detector",
  "version": "1.0.0",
  "main": "index.js",
  "apiVersion": "^0.104.0",
  "needs": ["reports"],
  "contributes": {}
}
```

Without it every call rejects `reports/undeclared`.

## Where reports live

One JSON file per run at `.veneer/reports/<pluginId>/<document>/<id>.json` in the project, written atomically. The `<document>` folder is a readable slug of the document's project-relative path plus a short hash, so the folder is browsable. The `<id>` is a UTC timestamp and a short random suffix, so names sort by time. Because they are plain files in the project, reports travel with Dropbox and go into git with the manuscript (the writer can keep them out with one `.gitignore` line for `.veneer/reports/`). Nothing is created until the first `save`.

A plugin reaches only its own reports: the kernel passes the plugin's ID, never the plugin. A loose file has no project, so every call rejects `reports/no-project`.

## The calls

```ts
// After a run finishes.
const entry = await api.reports.save(docPath, {
  title: 'Sapling, 82% likely AI', // one line for a history row
  summary: 'Mixed', // optional second line
  docHash, // optional: a hash of the text when the run was made
  data: { score: 0.82, passages } // your own JSON; kept as it is
})

// A history list: newest first, without the data, plus the folder's total size.
const { entries, totalBytes } = await api.reports.list(docPath)

// Open one run in full.
const report = await api.reports.read(entries[0].id)

// Delete one, or everything but the newest N (0 removes all for that file).
await api.reports.remove(entry.id)
const gone = await api.reports.removeOlder(docPath, 1)

// Redraw the list when this window saves or removes a report.
api.reports.onChanged(({ docPath }) => refresh(docPath))
```

A report is at most 2 MB serialized (`reports/too-big`). There is no total cap: every run is kept until the writer deletes it, and `list` returns `totalBytes` so a plugin can show "Reports take 3 MB". Put the passage text in `data` rather than only offsets, since the document changes between runs.

## Renames and deleted documents

When the writer renames or moves a document (or a folder), its reports follow it: `docPath` on every entry is updated. A deleted document keeps its reports, because they belong to the project. `api.reports.listOrphans()` returns each document that has reports but is no longer in the project (`{ docPath, count, bytes }`), so a plugin can offer a "Delete reports for removed files" button that calls `removeOlder(docPath, 0)`.

## In tests

The fake host's `reports` is in memory: the same methods and error codes, newest first, with `host.reports` (a map by id) to look inside. It needs `needs: ["reports"]` in the manifest, as the real one does. Its `listOrphans` is always empty.

## Logs

Veneer logs ids and byte counts only, never a title, summary, or any of your data. Keep that rule in your plugin too.
