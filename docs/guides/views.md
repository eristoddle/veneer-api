# Host-drawn views

You never draw UI. You hand the kernel **data**, and it draws it with Veneer's look: frame, tabs, focus, Esc, filter, arrow keys, and every border-free detail. You never import Veneer's React, Tailwind, or Motion.

## Surfaces (side panels)

Declare a surface in the manifest, then give it a view:

```ts
api.surfaces.setView('my-plugin:list', {
  kind: 'list',
  items: [
    { id: 'a', label: 'Alpha', detail: '3 notes' },
    { id: 'b', label: 'Beta' }
  ],
  selectedId: 'a',
  empty: { text: 'Nothing here yet.' }
})
api.surfaces.onOpen('my-plugin:list', (id) => {
  // The writer activated row `id`.
})
```

- A view is `{ kind: 'list' | 'tree', items, selectedId?, empty?, input? }`. A tree row has `children`; a row may have `detail`, `marks` (highlight ranges in the label), `depth` (indent), `kind` (file, folder, and so on), and `opens`.
- `input: { placeholder, value }` adds a text field above the rows. Typing reaches `api.surfaces.onInput`; the kernel adopts the `value` you hand back, so you clear the field with `''`.
- `onRefresh` fires when the kernel wants fresh data (each time the panel shows). Re-read and `setView` again.
- `api.surfaces.show(id)` opens the panel with focus in it.

### Which side

Left is the whole project (Files, Search); right is the current file (Outline, Properties, Word Count). Say which your panel is with `scope` in its manifest entry, and leave out `side`: `"scope": "project"` opens on the left by default, `"scope": "file"` on the right. A surface with neither `side` nor `scope` is refused. If you give both, `side` wins and `scope` only describes the panel. The writer can still move any panel to the other side, and the move is remembered, so it beats both. A surface with no `scope` stays where its `side` says.

```json
{ "id": "my-plugin:days", "title": "Days", "icon": "calendar", "scope": "project" }
```

A panel is **hidden until the writer summons it**: from the palette ("Show <title>" exists for every surface), a key, or a top-bar button they turned on.

## Row actions

Declare `rowActions` on a surface (`{ id, title, input, appliesTo, key?, prompt?, verb? }`) and the kernel draws the menu, the inline name field, or the confirmation. You get one value in `api.surfaces.onRowAction(id, (actionId, rowId, value) => ...)` and turn it into `api.vault` calls. `beginRowAction` starts the same action from a command.

## Palette providers

A provider feeds items into the palette's files mode:

```ts
api.palette.setItems('my-plugin:notes', [{ id: 'inbox', label: 'Inbox' }])
api.palette.onRun('my-plugin:notes', (itemId) => void api.workspace.open(`${itemId}.md`))
api.palette.onRefresh('my-plugin:notes', async () => {
  api.palette.setItems('my-plugin:notes', await loadNotes())
})
```

## Document files, images, HTML

`api.vault` reads and writes documents (see its reference). `api.resources.imageSource(src)` returns a safe source for an image, or `null` when it is remote and remote images are off; remote sources never load directly. `api.resources.sanitizeHtml(html)` returns a safe `DocumentFragment`.

## The raw-DOM escape hatch

If a list or tree can't express your view, a surface may hand over `{ kind: 'dom', mount }` and fill an element itself. This is **unstable** (see [unstable](unstable.md)): style it only with `--vn-*` variables, and expect it to change.

## Action rows and meters (API 0.70.0)

An action in a list ("Check for AI writing", "Clear marks") is a row with `button: true`: the kernel draws it as a small button with its `label`, on its own line, with `detail` as a caption under it. Pressing it (or Enter on it) reaches `onOpen` like any row, and the panel stays open. A row with `meter: 0.4` (a number from 0 to 1; others are clamped) gets a thin fill bar before its label, so a score or a share needs no bars drawn from block characters. Cards ignore both.

```ts
api.surfaces.setView('my-plugin:checks', {
  kind: 'list',
  items: [
    { id: 'readability', label: 'Readability 62', meter: 0.62 },
    { id: 'run', label: 'Check again', detail: 'Reads the whole page', button: true }
  ]
})
```

## Row roles, sections, and button rows (API 0.81.0)

A panel that draws every row the same reads as one wall of text. Say what kind of thing each row is. `role: 'heading'` is a section title (semibold, a step larger, space above; it only selects unless you set `opens: true`). `role: 'text'` is body to read (the reading face, a comfortable line height, wrapped in full). `role: 'note'` is an instruction or explanation (smaller and muted). Rows that follow each other with the same `section` value draw on one soft tinted block. On `button` rows, `inline: true` puts consecutive buttons on one wrapping line (their `detail` becomes the tooltip, not a caption), and `primary: true` marks the main one. Left and Right move along a button row. An unknown `role` is ignored, and rows without these fields draw as before.

```ts
api.surfaces.setView('my-plugin:card', {
  kind: 'list',
  items: [
    { id: 'title', label: 'Street you grew up on', role: 'heading', section: 'today', detail: 'Writing practice' },
    { id: 'body', label: 'Write about the street for five minutes.', role: 'text', section: 'today' },
    { id: 'tip', label: 'No editing while you write.', role: 'note', section: 'today' },
    { id: 'start', label: 'Start', button: true, inline: true, primary: true, section: 'today', detail: 'Begin the timer' },
    { id: 'skip', label: 'Skip', button: true, inline: true, section: 'today' }
  ]
})
```

## Actions look like buttons

Anything that does something (runs a check, sends text, spends credits, writes a file, changes a setting) looks like a button; text that looks like a link only goes somewhere (opens a page, a document, or a place). In a list or tree, set `button: true` on the row; `empty.action` and `noteAction` are already drawn as buttons. Plugins never style an action as a link: no underline and no accent-colored text on something that runs. In a `{ kind: 'dom' }` view, draw an action as a filled control with the documented tokens:

```js
const button = doc.createElement('button')
button.type = 'button'
button.textContent = 'Check again'
button.style.cssText =
  'padding:6px 10px;border-radius:6px;background:var(--vn-surface-control);color:var(--vn-text);cursor:default;'
button.addEventListener('click', run)
```

## Cards (API 0.56.0)

An items view with `layout: 'cards'` draws each item as a card. Besides the title and `image`, an item can carry `synopsis` (up to four lines), `cardLabel: { text, color? }` (a color bar and the first chip; `color` is 1 to 6, else the host picks one from the text), `tags` (the first three show), and `editable: { synopsis: true }`. A double-click on an editable synopsis opens a text field; Enter saves, Shift+Enter is a new line, Escape cancels, and leaving the field saves. The new text reaches `api.surfaces.onItemEdit(surfaceId, (itemId, field, value) => ...)`, and the view you set next is the truth. `reorderable` works on cards: drag a card, or Alt+Left and Alt+Right on the focused one. `cardsWhenNarrow: true` draws cards even in a narrow panel (one column under 520px, two from there), and `keepsPanel: true` on an item keeps a floating panel open when it is opened, for an item that turns the panel into something else.

## Card groups and the read view (API 0.64.0)

In a `tree` view with `layout: 'cards'`, an item with `group: true` and `children` draws as a heading across the grid with its children as cards under it: a chapter and its scenes. Clicking the heading collapses it. With `reorderable`, a card moves among its group's cards, and a card dropped in another group reaches `surfaces.onReorder` with that group as `parentId`.

`{ kind: 'read', sections: [{ id, title?, markdown }] }` is a read-only page of markdown drawn the way Help is drawn, best on the page (`side: "page"`) or in a `side: "modal"` surface: a chapter, or a whole book, to read straight through. Clicking a section title, or double-clicking inside a section, reaches `surfaces.onOpen` with the section's `id`, so the plugin can open that file. `api.workspace.createFromTemplate` also takes `folder`, a project-relative folder that replaces the template's for one call.

## The page (API 0.85.0)

A surface with `"side": "page"` draws over the whole editor area, between any pinned side panels, with the open document waiting untouched underneath (its text, selection, scroll, and undo stay as they were). Use it for something the writer reads or browses at length, such as a folder's cards or a whole chapter; a side panel suits a short list beside the text, and the modal suits a short task. One page shows at a time: showing a second replaces the first.

Any view kind draws on the page. A `read` view uses the editor's own page type; cards use a wider grid. While the page shows, the selection box, the selection pill, find, and the page status line step aside, since they are about the text underneath.

The writer goes back with Esc (focus in the page), the Close button, `api.surfaces.close(id)`, a document opening by any path, or a project switch. Pinned and floating side panels, the modal, Settings, and Help still draw over it.

`api.surfaces.setHeader(id, header)` gives a page or modal surface a header the kernel draws: a title, a quiet `detail`, a segmented `switch` of 2 to 4 options, up to 4 `actions` (icon buttons when they have an `icon`), then Close. A switch pick or an action press reaches `api.surfaces.onAction(id, actionId)` with the option's or action's id; the switch redraws only when you call `setHeader` again. `setHeader(id, null)` clears it.

`api.surfaces.show(id, { focus })` on a `read` view takes a section id and scrolls that section to the top.

`RowActionContribution.button: { icon }` (an action with `input: "none"`) also draws the action as a small icon button on the right of each row it applies to, shown while the pointer is over the row. It is a pointer shortcut; the menu entry stays the keyboard way.

## The teleprompter (API 0.86.0)

`{ kind: 'prompter', blocks: [{ id, text, label? }], wordsPerMinute, startAt? }` is a teleprompter the kernel draws and runs on the page (`"side": "page"`). Any other surface throws `plugin/bad-view` when given one, and a prompter cannot sit inside a `split`. `text` is plain text, `label` a quiet line above a block (a section title or a speaker), `wordsPerMinute` runs from 60 to 300, and `startAt` is the id of the block to open at. Up to 2,000 blocks and 300,000 characters.

The kernel draws large type (56 px to start, 32 to 120) in the page font and the theme's page colors, a faint reading band a third of the way down, and scrolls the words past it at the given rate; a block takes as long as it has words. With Reduce Motion it advances a line at a time. A three-second countdown comes before the first start. The controls are kernel-drawn buttons that fade while playing and return when the mouse moves: Play or Pause, Slower, Faster, Smaller, Bigger, Mirror (flips the text for beam-splitter glass), Back to start, Full Screen, and Close. Keys: Space, Up and Down (speed, 10 words a minute a step), Left and Right (the previous or next block), `+` and `-` (size), `M`, Home, and Esc. While it shows, pinned side panels step aside and the header and top bar fade with the controls. Speed, size, and mirror stay for the session per surface; each open starts at `wordsPerMinute` unless the writer changed it.

Set the header first, then the view, then show the page:

```ts
api.surfaces.setHeader('my-plugin:prompter', { title: 'My talk', detail: '7:12 at 150 words a minute' })
api.surfaces.setView('my-plugin:prompter', {
  kind: 'prompter',
  wordsPerMinute: 150,
  blocks: [{ id: 'hook', label: 'Hook', text: 'I had three notes apps and I trusted none of them.' }]
})
await api.surfaces.show('my-plugin:prompter')
```

## Forms: a checklist and a button under a field (API 0.107.0)

A `{ kind: 'form' }` view takes typed fields. The `checklist` field draws tick boxes for a long list, such as a project's files. Its `value` is the array of ticked `value`s, and each tick reaches `api.surfaces.onFormChange(surfaceId, fieldId, string[])`. Give it `items: [{ value, label, group?, detail? }]` (at most 5,000; more are cut, with a line saying so). Items with no `group` come first with no heading; each group has a heading showing "n of m", opens and closes, and has its own tick box that ticks or unticks every item in it. `open: ['posts']` names the groups drawn open at first (a group with a ticked item is always open). With more than 12 items a filter line appears; ticked items it hides stay ticked, and the field says how many. A value no item has is dropped.

`FormField.action: { id, label }` draws a small button under any field, after its hint. Pressing it reaches `api.surfaces.onAction(surfaceId, id)`, so a field can carry "Add a folder" next to the list it fills. `hintAction` draws a link and is for navigation only.

```ts
api.surfaces.setView('my-plugin:build', {
  kind: 'form',
  submitLabel: 'Build',
  fields: [
    {
      id: 'samples',
      type: 'checklist',
      label: 'From this project',
      value: [],
      items: files.map((f) => ({ value: f.path, label: f.name, group: f.folder })),
      open: [currentFolder],
      action: { id: 'my-plugin:add-folder', label: 'Add a folder' }
    }
  ]
})
```

## Panels for one project type (API 0.58.0)

`SurfaceContribution.projectType` (a full type id) hides a panel's tab unless the open project has that type or a type that extends it. See the project-types guide.

`SurfaceContribution.extensions` (and `CommandContribution.extensions`, added in 0.75.0) ties a panel or a command to a file type: `"extensions": ["fountain"]` shows the panel's tab, its "Show X" palette entry, and the command only while the open document is a `.fountain` file, in any folder. With no document open nothing matches, and a panel that was open comes back when such a document shows again. The list is 1 to 4 lowercase extensions, never `md` or `markdown`.
