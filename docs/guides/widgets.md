# Widgets

A widget is a small panel card made from a prompt: a package with one manifest and one `index.js` that hands the kernel rows to draw. Widgets stack in the Widgets panel (the left one for the project, the right one for the open page). Added in API 0.88.0.

## The entry

A widget package declares exactly one entry in `contributes.widgets` and nothing else: no commands, surfaces, tools, settings, row actions, syntax, or project types. The validator refuses the rest. It may declare `programs`, `needs: ["sourceFolders"]`, `secrets`, and sites as any plugin does. Its `description` is its help (shown on the card menu); there is no `HELP.md`.

```json
{
  "id": "slots",
  "name": "Publishing slots",
  "version": "1.0.0",
  "apiVersion": "^0.103.0",
  "main": "index.js",
  "description": "Posts by publish date over the next 14 days, with the empty days open.",
  "contributes": {
    "widgets": [{ "id": "slots:board", "title": "Publishing slots", "scope": "project", "refresh": { "minutes": 60 } }]
  }
}
```

- `scope`: `project` widgets stack in the left Widgets panel, `file` widgets in the right one.
- `refresh`: `"open"` (the default) refreshes when the panel opens; `{ "minutes": 5 to 1440 }` also refreshes on a timer while the window is open, even with the panel closed.
- `projectType`: a list of project types the widget shows in; every project when left out.
- `writes`: false by default. A widget's `api.vault` writes reject `widget/read-only` unless this is true. The card and the trust ask name it.

## Rows, refresh, and buttons

The kernel decides when to refresh; a widget keeps no timers. It hands rows with `api.widgets.setView(id, rows)`, answers `api.widgets.onRefresh(id, handler)` (told the open document for a `file` widget), and `api.widgets.onAction(id, handler)` for button rows. Rows are `ViewItem`s with the `role`, `section`, and `button` fields; a `DomView` is refused with `widget/bad-view`. Anything that does something is a button row.

```js
api.widgets.onRefresh('slots:board', async () => {
  const posts = await api.vault.query({ folder: '_posts' })
  api.widgets.setView('slots:board', [
    { id: 'head', label: `${posts.length} posts`, role: 'heading' }
  ])
})
```

## Telling the writer

`api.widgets.notify(id, message)` draws an in-app notice naming the widget with a Show button, and puts a dot on the Widgets tab until the panel is opened. It shares the notice limit and drops the same message from the same widget within an hour. Notify only when something worth knowing changed, never on every refresh. There are no macOS notifications, and nothing runs while Veneer is closed.

## What a widget may reach

- **Project files** through `api.vault`, read-only unless `writes: true`. `api.projectData` is open to every widget as its own snapshot store.
- **Folders the writer grants** through `api.sources`: `pickFolder` behind a button, `list(id, dir, { files: 'all' })` for every file kind with `modified` and `size`, and `stat(id, path)` for one file's kind, size, and modified time (for example a token file's age).
- **Programs** declared in the manifest, run with argument arrays and no shell. Prefer `git` over a shell pipeline.
- **Sites** declared in the manifest, through `api.net.fetch`.

## Interpreters and trust

A widget that declares an interpreter (`sh`, `bash`, `zsh`, `fish`, `python`, `python3`, `node`, `deno`, `bun`, `ruby`, `perl`, `php`, `osascript`, `lua`, `tclsh`) does not run until the writer presses Run it on its card, which says it can run any code. A widget carried in a project folder from elsewhere asks first: the trust ask names every program, interpreter, site, and whether it writes. Answers are kept per widget by a fingerprint of its files, so an edit from outside asks again.

## Testing

The fake host has `widgets` as well: `host.widgetViews`, `host.widgetNotices`, `host.refreshWidget(id, { document })`, and `host.widgetAction(id, actionId)`.
