# Interface: PluginApi

Defined in: [index.ts:5607](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L5607)

What a plugin receives in `onload`. Every method that registers returns a `Disposable`.

## Properties

### pluginId

> `readonly` **pluginId**: `string`

Defined in: [index.ts:5608](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L5608)

***

### apiVersion

> `readonly` **apiVersion**: `string`

Defined in: [index.ts:5609](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L5609)

***

### commands

> `readonly` **commands**: `object`

Defined in: [index.ts:5610](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L5610)

#### handle()

> **handle**(`id`, `handler`): [`Disposable`](Disposable.md)

Attaches the handler for a command declared in this plugin's manifest. An ID the
manifest doesn't declare throws `plugin/undeclared-contribution` (AD-5).

Returns a Disposable. The kernel disposes it when the plugin unloads or is turned off; dispose it earlier to stop.

Return a promise that settles when the work is done: while it is pending, Veneer shows the writer that the command is running and does not start it again.

##### Parameters

###### id

`string`

###### handler

[`CommandHandler`](../type-aliases/CommandHandler.md)

##### Returns

[`Disposable`](Disposable.md)

##### Example

```ts
export function onload(api: PluginApi): void {
  api.commands.handle('my-plugin:hello', () => {
    console.log('Hello from my plugin')
  })
}
```

#### run()

> **run**(`id`): `Promise`\<`void`\>

Runs a registered command by ID, any plugin's or core's, the way the palette does
(Story 28.3). Rejects `plugin/unknown-command` for an ID nothing registers; a command that
needs a selection fails as it does from the palette.

##### Parameters

###### id

`string`

##### Returns

`Promise`\<`void`\>

##### Example

```ts
await api.commands.run('veneer:typewriter-mode')
```

***

### tools

> `readonly` **tools**: `object`

Defined in: [index.ts:5641](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L5641)

#### handle()

> **handle**(`id`, `handler`): [`Disposable`](Disposable.md)

Attaches the handler for a tool declared in this plugin's manifest
(`contributes.tools`). An ID the manifest doesn't declare throws
`plugin/undeclared-contribution` (AD-5). The handler returns a `ToolResult` and never
touches the page (AD-10).

Returns a Disposable. The kernel disposes it when the plugin unloads or is turned off; dispose it earlier to stop.

##### Parameters

###### id

`string`

###### handler

[`ToolHandler`](../type-aliases/ToolHandler.md)

##### Returns

[`Disposable`](Disposable.md)

##### Example

```ts
api.tools.handle('my-plugin:shout', (input) => ({
  kind: 'replace',
  options: [(input.selection?.text ?? '').toUpperCase()]
}))
```

***

### events

> `readonly` **events**: `object`

Defined in: [index.ts:5660](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L5660)

#### on()

> **on**(`name`, `listener`): [`Disposable`](Disposable.md)

Listens for a Veneer event by its `domain:past-verb` name. The listener gets the event object; the subscription is a disposable the kernel disposes with the plugin.

Returns a Disposable. The kernel disposes it when the plugin unloads or is turned off; dispose it earlier to stop.

##### Parameters

###### name

`` `${string}:${string}` ``

###### listener

[`EventListener`](../type-aliases/EventListener.md)

##### Returns

[`Disposable`](Disposable.md)

##### Example

```ts
api.events.on('vault:saved', (event) => {
  const saved = event as VaultSavedEvent
  console.log(`${saved.path} saved, ${saved.content.length} characters`)
})
```

***

### editor

> `readonly` **editor**: `object`

Defined in: [index.ts:5676](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L5676)

#### registerHost()

> **registerHost**(`factory`): [`Disposable`](Disposable.md)

Registers the editor host factory (AD-18). Only a plugin whose manifest declares
`contributes.editorHost: true` may call it; others get `plugin/undeclared-contribution`
(AD-5). The kernel calls the factory once it has a mount.

Returns a Disposable. The kernel disposes it when the plugin unloads or is turned off; dispose it earlier to stop.

##### Parameters

###### factory

[`EditorHostFactory`](../type-aliases/EditorHostFactory.md)

##### Returns

[`Disposable`](Disposable.md)

##### Example

```ts
export function onload(api: PluginApi): void {
  api.editor.registerHost((mount) => createMyEditor(mount.parent))
}
```

#### registerMode()

> **registerMode**(`id`, `extension`): [`Disposable`](Disposable.md)

Attaches the extension set for an editing mode declared in this plugin's manifest
(`contributes.editingModes`, FR-12, AD-5, AD-7). An undeclared ID throws
`plugin/undeclared-contribution`; registering one ID twice throws
`plugin/duplicate-handler`. The kernel applies it when the writer picks the mode, which
activates the plugin first if needed. If applying it throws synchronously (see
`EditorHost.setMode`), the previous mode is restored and the plugin fails with one notice;
errors CM6 catches itself (view plugins, decoration providers) are only logged. A mode
must only draw (see `EditingModeExtension`). Disposing withdraws the mode; if it was showing,
the editor falls back to the default mode.

##### Parameters

###### id

`string`

###### extension

`unknown`

##### Returns

[`Disposable`](Disposable.md)

##### Example

```ts
api.editor.registerMode('my-plugin:typewriter', typewriterExtensions)
```

#### registerBlockRenderer()

> **registerBlockRenderer**(`id`, `render`): [`Disposable`](Disposable.md)

Attaches the handler for a fenced-block renderer declared in this plugin's manifest
(`contributes.blockRenderers`, Story 9.4, AD-5, AD-19). An undeclared ID throws
`plugin/undeclared-contribution`; registering one ID twice throws `plugin/duplicate-handler`.
The editor then asks it to draw matching blocks (see `BlockRenderer`). Disposing withdraws it.

##### Parameters

###### id

`string`

###### render

[`BlockRenderer`](../type-aliases/BlockRenderer.md)

##### Returns

[`Disposable`](Disposable.md)

##### Example

```ts
api.editor.registerBlockRenderer('my-plugin:shout', (block) => ({
  kind: 'html',
  html: `<p><strong>${block.text.toUpperCase().replace(/[<&]/g, '')}</strong></p>`
}))
```

#### onRenderSyntax()

> **onRenderSyntax**(`id`, `render`): [`Disposable`](Disposable.md)

Draws the matches of a syntax contribution (`contributes.syntax` with `render: true`,
Story 22.4, AD-5) off the caret line. The handler gets the matched text and groups and
returns a `SyntaxView` the kernel draws (text, sanitized HTML or SVG, or a project image);
results are cached by match text. It runs after the editor is idle, only for matches in or
near the view, and is aborted after `SYNTAX_RENDER_TIMEOUT_MS`; a throw, rejection, or
timeout leaves the match as styled text and raises one notice naming the plugin. An
undeclared ID throws `plugin/undeclared-contribution`.

Returns a Disposable. The kernel disposes it when the plugin unloads or is turned off; dispose it earlier to stop.

##### Parameters

###### id

`string`

###### render

[`SyntaxRenderer`](../type-aliases/SyntaxRenderer.md)

##### Returns

[`Disposable`](Disposable.md)

##### Example

```ts
api.editor.onRenderSyntax('my-plugin:shout', (match) => ({
  kind: 'text',
  text: match.groups[0].toUpperCase(),
  look: 'chip'
}))
```

#### onSyntaxClick()

> **onSyntaxClick**(`id`, `handler`): [`Disposable`](Disposable.md)

Called when the writer clicks the drawn view of a match of syntax contribution `id`. The
handler may call `api.workspace.open`, `api.vault`, or anything else it may use; the
caret does not move. Undeclared IDs throw `plugin/undeclared-contribution`.

Returns a Disposable. The kernel disposes it when the plugin unloads or is turned off; dispose it earlier to stop.

##### Parameters

###### id

`string`

###### handler

[`SyntaxClickHandler`](../type-aliases/SyntaxClickHandler.md)

##### Returns

[`Disposable`](Disposable.md)

##### Example

```ts
api.editor.onSyntaxClick('my-plugin:tag', (match) => {
  void api.workspace.open(`tags/${match.groups[0]}.md`)
})
```

#### getText()

> **getText**(): `string` \| `null`

The open document's text (`\n` line endings), or null when there is no editor or the
page is the untitled page before its first save created a file.

##### Returns

`string` \| `null`

##### Example

```ts
const text = api.editor.getText()
if (text !== null) console.log(`${text.split(/\s+/).length} words`)
```

#### getSelection()

> **getSelection**(): [`EditorSelection`](EditorSelection.md) \| `null`

The main selection, or null when `getText` would return null.

##### Returns

[`EditorSelection`](EditorSelection.md) \| `null`

##### Example

```ts
const selection = api.editor.getSelection()
if (selection !== null && selection.from !== selection.to) {
  console.log('Something is selected')
}
```

#### select()

> **select**(`from`, `to`): `void`

Places the caret (`from === to`) or selects `from`..`to` in the open document, clamped to
the text, and scrolls it into view (`from` after `to` puts a caret at `to`). The selection pill does not rise (the move is not the
writer's own selecting), and text and undo history are untouched. With no document open it
does nothing. Reach the editor only through this call, never the page. Added in 0.80.0.

##### Parameters

###### from

`number`

###### to

`number`

##### Returns

`void`

##### Example

```ts
const text = api.editor.getText() ?? ''
api.editor.select(text.length, text.length)
```

#### onChanged()

> **onChanged**(`listener`): [`Disposable`](Disposable.md)

Fires after any change to the open document's text (typing, undo, paste, a plugin's
edit), and when another document shows or none does, including the untitled page getting
its file (Story 2.11). It carries nothing: read `getText`, which may now be null. It
fires on every keystroke, so debounce heavy work. Disposed with the plugin; a throw fails
only this plugin.

##### Parameters

###### listener

() => `void`

##### Returns

[`Disposable`](Disposable.md)

##### Example

```ts
const subscription = api.editor.onChanged(() => scheduleRecount())
// api.editor.onChanged returns a Disposable; the kernel disposes it when the plugin unloads.
```

#### onTyping()

> **onTyping**(`listener`): [`Disposable`](Disposable.md)

Fires for the writer's own keystrokes in the page: a character, Enter, or a delete
(Story 28.3). Never for undo, paste, or a result the selection box applied, never with
the text, and only while the page has focus. Disposed with the plugin.

##### Parameters

###### listener

(`kind`, `detail`) => `void`

##### Returns

[`Disposable`](Disposable.md)

##### Example

```ts
api.editor.onTyping((kind, detail) => {
  if (kind === 'enter') api.sound.play('my-plugin:return')
  else if (detail.nearLineEnd) api.sound.play('my-plugin:bell')
})
```

The second argument says whether the caret is near the end of its line on screen
(`TypingDetail.nearLineEnd`, 0.65.0); a listener that takes one argument keeps working.

#### onSelectionChanged()

> **onSelectionChanged**(`listener`): [`Disposable`](Disposable.md)

Fires when the open document's main selection or caret moves, from any origin, while
`getSelection` would return non-null (Story 2.11). Disposed with the plugin; a throw fails
only this plugin.

##### Parameters

###### listener

(`selection`) => `void`

##### Returns

[`Disposable`](Disposable.md)

##### Example

```ts
api.editor.onSelectionChanged((selection) => {
  highlightHeadingAt(selection.from)
})
```

#### edit()

> **edit**(`changes`): `void`

Changes the open document: one transaction and one undo step, tagged `plugin:<id>`,
autosaved like typing (AD-8). Offsets are into `getText()`; several changes must be
sorted and not overlap. Throws `editor/unavailable` (no document), `vault/read-only`, or
`editor/bad-change`, each carrying `pluginId`.

##### Parameters

###### changes

[`TextChange`](TextChange.md) \| [`TextChange`](TextChange.md)[]

##### Returns

`void`

##### Example

```ts
api.editor.edit({ from: 0, to: 0, text: '# Title\n\n' })
```

#### setMarks()

> **setMarks**(`setId`, `marks`): `void`

Marks ranges of the open document (Story 9.17): annotations that show in the writing
itself. Each mark has an `id` (unique in the set), a `from` and `to` offset into the
text `getText` returns, a `kind` (`note`, `flag`, or `change`; the kernel picks the tint),
and an optional `label`. Setting a set replaces its marks; `[]` clears it. The kernel
draws them over the real text, never changing the text or the undo history, and the marks
follow the writer's edits. They go when the document is closed or switched and when the
plugin is turned off. A malformed set, or more than 3000 marks in all, throws
`plugin/bad-marks` with a plain sentence.

##### Parameters

###### setId

`string`

###### marks

[`Mark`](Mark.md)[]

##### Returns

`void`

##### Example

```ts
const text = api.editor.getText() ?? ''
const at = text.indexOf('lighthouse')
if (at >= 0) {
  api.editor.setMarks('my-plugin:notes', [
    { id: 'n1', from: at, to: at + 'lighthouse'.length, kind: 'note', label: 'Check the name' }
  ])
}
```

#### setTextStyles()

> **setTextStyles**(`setId`, `styles`): `void`

Styles ranges of the open document (Story 53.3): the host-drawn way for a plugin's editing
mode to give a file its own look, such as a screenplay page. Each `TextStyle` is a range
(`from` and `to` offsets into the text `getText` returns) with a closed set of options:
for whole lines (`scope: 'line'`) `face`, `indent`, `width`, and `align`, and for lines or
text `weight`, `caps`, and `dim` (`'off-caret'` dims it only while the caret is not on its
line). The plugin hands over data and the kernel draws it, never changing the text or the
undo history; the styles follow the writer's edits until the plugin sets them again. Setting
a set replaces its styles; `[]` clears it. They go when the document is closed or switched
and when the plugin is turned off. A malformed set, or more than 20000 styles in all,
throws `plugin/bad-text-styles` with a plain sentence.

##### Parameters

###### setId

`string`

###### styles

[`TextStyle`](TextStyle.md)[]

##### Returns

`void`

##### Example

```ts
const text = api.editor.getText() ?? ''
api.editor.setTextStyles('my-plugin:look', [
  { from: 0, to: text.length, scope: 'line', face: 'typewriter', width: 60 },
  { from: 0, to: Math.min(20, text.length), scope: 'line', weight: 'bold', caps: true }
])
```

#### setLineNotes()

> **setLineNotes**(`setId`, `notes`): `void`

Puts faint notes in the page margin, one beside each line named (API 0.87.0): a syllable
count, a rhyme letter. Setting a set replaces its notes and an empty list clears it; the
notes follow edits. At most `MAX_LINE_NOTES` per plugin; a bad list throws
`plugin/bad-line-notes` with a plain sentence.

##### Parameters

###### setId

`string`

###### notes

[`LineNote`](LineNote.md)[]

##### Returns

`void`

##### Example

```ts
api.editor.setLineNotes('my-plugin:counts', [{ at: 0, text: '10 A', tone: 'muted' }])
```

#### onKey()

> **onKey**(`handler`): [`Disposable`](Disposable.md)

Answers Enter, Tab, and Shift-Tab in the page (Story 53.4): the host-drawn way for a plugin's
editing mode to type its own way, such as a screenplay's next element. The handler is called
with the key while a file of a plugin's `documentTypes` is open, and returns the edit as
data, `{ changes, caret }` with offsets into `getText`, or `null` to leave the key alone.
The kernel checks it and applies it as one editor transaction (AD-8), so one undo step; a
bad answer or a throw is ignored and the key does its normal job. The first live handler
that answers wins, so check the open document is yours. Returns a Disposable.

##### Parameters

###### handler

(`event`) => [`KeyEdit`](KeyEdit.md) \| `null` \| `undefined`

##### Returns

[`Disposable`](Disposable.md)

##### Example

```ts
api.editor.onKey(({ key }) => {
  const at = api.editor.getSelection()
  if (key !== 'Tab' || at === null || at.from !== at.to) return null
  return { changes: [{ from: at.from, to: at.to, text: '    ' }], caret: at.from + 4 }
})
```

#### onComplete()

> **onComplete**(`handler`): [`Disposable`](Disposable.md)

Offers a completion popup in the page (Story 53.4): called after each change in the open
document (a file of a plugin's `documentTypes` or a markdown note, so a handler checks the
document is one it owns; markdown notes are asked since Story 54.4), with the caret offset, and returns a `CompletionList`
(`from` where the typed text starts, and up to 30 `options`) or `null` for no popup. The
kernel draws it under the caret (AD-4, never ghost text); Enter or Tab writes the chosen
row in place of the text from `from` to the caret, Esc closes it. Keep it quick and
synchronous; a throw or a bad list shows nothing. Returns a Disposable.

##### Parameters

###### handler

(`event`) => [`CompletionList`](CompletionList.md) \| `null` \| `undefined`

##### Returns

[`Disposable`](Disposable.md)

##### Example

```ts
api.editor.onComplete(({ head }) => {
  const text = api.editor.getText() ?? ''
  const start = text.lastIndexOf('\n', head - 1) + 1
  const typed = text.slice(start, head)
  if (typed.length < 2 || !'ANNA'.startsWith(typed.toUpperCase())) return null
  return { from: start, options: [{ label: 'ANNA', detail: 'character' }] }
})
```

#### setStatus()

> **setStatus**(`text`): `void`

Shows one short line of text, a readout such as "Page 12 of 104", in a faint, host-drawn spot
at the foot of the page (Story 53.5): the kernel draws it, never a plugin, and it takes no
clicks. `null` or an empty string clears it. Text is cut to `MAX_STATUS_LENGTH` characters
and stripped of line breaks. It belongs to the open document: opening another document or
switching project clears it, and so does turning the plugin off, so set it again on
`document:opened`. When several plugins set one, the most recent shows.

##### Parameters

###### text

`string` \| `null`

##### Returns

`void`

##### Example

```ts
const words = (api.editor.getText() ?? '').split(/\s+/).filter(Boolean).length
api.editor.setStatus(`${words} words`)
```

#### onMarkClick()

> **onMarkClick**(`setId`, `handler`): [`Disposable`](Disposable.md)

Called with a mark's `id` when the writer clicks one of this plugin's marks in set
`setId`; the caret still moves. The plugin decides what to show.

Returns a Disposable. The kernel disposes it when the plugin unloads or is turned off; dispose it earlier to stop.

##### Parameters

###### setId

`string`

###### handler

(`markId`) => `unknown`

##### Returns

[`Disposable`](Disposable.md)

##### Example

```ts
api.editor.onMarkClick('my-plugin:notes', (markId) => {
  api.surfaces.show('my-plugin:notes-panel')
  console.log(`Clicked ${markId}`)
})
```

***

### vault

> `readonly` **vault**: `object`

Defined in: [index.ts:5977](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L5977)

#### process()

> **process**(`path`, `fn`): `Promise`\<`string`\>

Read-modify-write of the document at `path` (an API path: project-relative, or absolute
for a loose file) (AD-8). `fn` gets the current text (`\n` endings) and returns the new
text; the promise resolves to it. The open document changes through the editor as one
undo step; a closed one is written atomically by main, changing only the edited bytes and
keeping line endings, BOM, and encoding, then `vault:saved` is emitted. If the file
changes between the read and the write, `fn` runs again (up to three tries). Returning
the same text writes nothing; line endings in the returned text are normalized to `\n`.
Only documents (`.md`, `.markdown`, and a file type a plugin declares in `documentTypes`) can be processed. Rejects, carrying
`pluginId`, with:
- `vault/out-of-scope`: outside the project or loose folder, or not a document;
- `vault/read-failed`: the file is missing or can't be read; `vault/write-failed`;
- `vault/read-only`: not UTF-8 (or UTF-16 with a BOM);
- `vault/changed`: still changing after three tries;
- `vault/document-open`: open in the editor but not the active document;
- `editor/bad-change`: `fn` returned something other than a string;
- `editor/unavailable`: no document handle; `plugin/unavailable`: the plugin is disabled
  or failed.
If `fn` throws, rejects with that error and nothing changes.

##### Parameters

###### path

`string`

###### fn

(`text`) => `string`

##### Returns

`Promise`\<`string`\>

##### Example

```ts
const next = await api.vault.process('notes/todo.md', (text) => text.replace('- [ ] ship', '- [x] ship'))
```

#### read()

> **read**(`path`): `Promise`\<`string`\>

The text of the document at `path` as of its last save: what is on disk, with `\n`
endings, the same text a `vault:saved` event for that save carried (FR-55, AD-8). An open
document's unsaved edits are not in it. The Story 7.6 foundation for a history plugin
that reads what each save wrote. Only documents (markdown, or a plugin's `documentTypes`); rejects, carrying `pluginId`,
with `vault/out-of-scope`, `vault/read-failed`, `vault/read-only` (not UTF-8, or UTF-16
without a BOM), or `plugin/unavailable`.

##### Parameters

###### path

`string`

##### Returns

`Promise`\<`string`\>

##### Example

```ts
const savedText = await api.vault.read('chapters/one.md')
console.log(`${savedText.length} characters on disk`)
```

#### saveNow()

> **saveNow**(): `Promise`\<`void`\>

Saves the open document now, if it has unsaved typing, and resolves once it is on disk,
so a following `vault.read` returns what the page shows (Story 9.19). With nothing open
or nothing unsaved it resolves at once. Rejects `vault/write-failed` when the save fails.

##### Returns

`Promise`\<`void`\>

##### Example

```ts
await api.vault.saveNow()
const chapter = await api.vault.read('chapters/one.md')
```

#### readFile()

> **readFile**(`path`): `Promise`\<`Uint8Array`\<`ArrayBufferLike`\>\>

An image file's bytes, for an export that sends a chapter's pictures or a cover (Story
9.19). A `.docx` file's bytes are read the same way (Story 30.6), and so are an `.epub` (a zip)
and a `.pdf`, which a program such as pandoc wrote into the project (Story 54.6). `path` is an API path inside the open project, or inside a loose file's own folder:
stricter than the page, which may show `../images/x.png` from outside it. Only the image
types the editor draws (PNG, JPEG, GIF, WebP, SVG), whose bytes must really be an image (or
a real zip or PDF),
up to 100 MB. Anything else rejects `vault/out-of-scope` (or `vault/too-large`).

##### Parameters

###### path

`string`

##### Returns

`Promise`\<`Uint8Array`\<`ArrayBufferLike`\>\>

##### Example

```ts
const cover = await api.vault.readFile('images/cover.png')
console.log(`${cover.byteLength} bytes`)
```

#### readText()

> **readText**(`path`): `Promise`\<`string`\>

A small site file's text, for a plugin that reads a project's own configuration (Story
51.2): `_config.yml`, a data file, a layout. Only `.yml`, `.yaml`, `.json`, `.toml`, `.html`,
`.htm`, `.liquid`, `.txt`, `.csv`, and `.xml` files (and, since 0.71.0, a bibliography: `.bib`, `.bibtex`, and `.csl`; and, since 0.72.0, a Docusaurus `sidebars.js`, `.ts`, `.cjs`, or `.mjs`, so a plugin can tell a hand-written sidebar from an autogenerated one, never written), at most 2 MiB, inside the project (or a
loose file's own folder); read-only, with `\n` as read from disk and any byte-order mark
dropped. A markdown document is read with `read`. Rejects `vault/out-of-scope` (outside, a
link out, or another type), `vault/too-large`, or `vault/read-failed` (missing). Added in
0.68.0.

##### Parameters

###### path

`string`

##### Returns

`Promise`\<`string`\>

##### Example

```ts
const config = api.yaml.parse(await api.vault.readText('_config.yml'))
```

#### writeText()

> **writeText**(`path`, `text`): `Promise`\<`void`\>

Writes a small site file's text, for a plugin that edits a project's own configuration
(Story 55.1): a Docusaurus `_category_.json`, a data file. The same types `readText` reads
(`.yml`, `.yaml`, `.json`, `.toml`, `.html`, `.htm`, `.liquid`, `.txt`, `.csv`, `.xml`,
`.bib`, `.bibtex`, `.csl`; never a markdown document, which `process` owns), at most 2 MiB,
inside the project, in an existing folder, never under a dot-named folder. The text is
written with `\n` line breaks and the file's own line endings, encoding, and byte-order
mark are kept; a new file is UTF-8. The write is atomic and is one action the writer may be
asked to allow. Rejects `vault/out-of-scope` (outside, a dot-named folder, or another
type), `vault/too-large`, `vault/document-open` (the file is open in the editor, which owns
it), `vault/read-only`, or `vault/write-failed`. Added in 0.72.0.

##### Parameters

###### path

`string`

###### text

`string`

##### Returns

`Promise`\<`void`\>

##### Example

```ts
await api.vault.writeText('docs/guide/_category_.json', JSON.stringify({ label: 'Guide', position: 2 }, null, 2))
```

#### saveImage()

> **saveImage**(`bytes`, `name?`): `Promise`\<[`SavedImage`](SavedImage.md)\>

Saves image bytes for the open document (FR-62, AD-14) and resolves to the markdown to
insert: `![alt](link)`. Main writes the file into the document's own folder, or the
project's `imageFolder` from `.veneer/config.json`, and never overwrites (a clash gets
`-2`, `-3`). The type is sniffed from the bytes: PNG, JPEG, GIF, WebP, or SVG, at most
`MAX_IMAGE_BYTES`. `name` is a dropped file's own name, made filesystem-safe; without it
the image was pasted and is named `image-YYYYMMDD-HHMMSS.<ext>`. `link` is relative to the
document, with `/` separators and unsafe characters percent-encoded; `alt` is the file's
stem, with `\`, `[`, and `]` escaped. On the untitled page the kernel first creates its
file. On failure the kernel raises one notice; the promise rejects, carrying `pluginId`,
with `vault/not-image`, `vault/too-large`, `vault/bad-image-folder`, `vault/write-failed`,
`vault/read-only`, `vault/unknown-document` (the document was switched or closed while
saving), `editor/unavailable` (no document), or `plugin/unavailable`.

##### Parameters

###### bytes

`Uint8Array`

###### name?

`string`

##### Returns

`Promise`\<[`SavedImage`](SavedImage.md)\>

##### Example

```ts
const { link, alt } = await api.vault.saveImage(pngBytes, 'cover.png')
api.editor.edit({ from: 0, to: 0, text: `![${alt}](${link})` })
```

#### onImageDestination()

> **onImageDestination**(`handler`): [`Disposable`](Disposable.md)

Chooses where pasted and dropped images are saved (Story 17.2). Needs
`contributes.imageDestination: true` in the manifest, which also activates the plugin when
an image arrives. The kernel asks with the document, the file name, and whether a site
root is set; return a folder under the project or the site root, or `undefined` for the
default. A throw, no answer within 2 seconds, or a folder outside the project and site
root raises one notice naming the plugin and falls back to the default. With several
such plugins the first in load order wins. Stops when disposed or the plugin is turned off. Rejects
`plugin/undeclared-contribution` without the manifest flag.

##### Parameters

###### handler

[`ImageDestinationHandler`](../type-aliases/ImageDestinationHandler.md)

##### Returns

[`Disposable`](Disposable.md)

##### Example

```ts
api.vault.onImageDestination(({ siteRoot }) =>
  siteRoot ? { folder: `images/${new Date().getFullYear()}`, base: 'site' } : undefined
)
```

#### saveAttachment()

> **saveAttachment**(`bytes`, `name`): `Promise`\<[`SavedAttachment`](SavedAttachment.md)\>

Saves a non-image file beside the open document for a link (Story 13.4). The file goes in
the project's `veneer:attachment-folder`, else its image folder, else the document's own
folder, created if missing, and never overwrites (a clash gets `-2`, `-3`). `name` is the
file's own name, made filesystem-safe; the bytes are not inspected, at most
`MAX_ATTACHMENT_BYTES`. `link` is relative to the document and is wrapped in `<...>` when
the path has a space, so it stays one valid link; `label` is the file name with `\`, `[`,
and `]` escaped. On the untitled page the kernel first creates its file. On failure the
kernel raises one notice; the promise rejects, carrying `pluginId`, with `vault/too-large`,
`vault/bad-image-folder`, `vault/write-failed`, `vault/read-only`,
`vault/unknown-document`, `editor/unavailable`, or `plugin/unavailable`.

##### Parameters

###### bytes

`Uint8Array`

###### name

`string`

##### Returns

`Promise`\<[`SavedAttachment`](SavedAttachment.md)\>

##### Example

```ts
const { link, label } = await api.vault.saveAttachment(pdfBytes, 'Notes 2026.pdf')
api.editor.edit({ from: 0, to: 0, text: `[${label}](${link})` })
```

#### list()

> **list**(`options?`): `Promise`\<[`VaultEntry`](VaultEntry.md)[]\>

The open scope's documents and folders (FR-10, AD-14), read fresh from disk: every
markdown file (`.md`, `.markdown`) and every folder holding one (or a Docusaurus `_category_.json` or `_category_.yml`), dot-entries and
symlinks skipped, at most `MAX_VIEW_ITEMS` entries. A loose file's scope lists only that
file; with nothing open the list is empty. File contents are never read. Rejects, carrying
`pluginId`, with `vault/read-failed` or `plugin/unavailable`. With no `options` the list is
markdown, images, and Word files, as before. `options.extensions` (0.76.0) lists exactly
markdown, images, plugin-declared documents, and files of those extensions (Word files only
when `docx` is named); `options.all` lists every file.

##### Parameters

###### options?

[`VaultListOptions`](VaultListOptions.md)

##### Returns

`Promise`\<[`VaultEntry`](VaultEntry.md)[]\>

##### Example

```ts
const files = (await api.vault.list()).filter((e) => e.kind === 'file')
console.log(files.map((f) => f.path))
const withCsv = await api.vault.list({ extensions: ['csv'] })
```

#### create()

> **create**(`path`, `text?`): `Promise`\<`void`\>

Creates a markdown document at `path` (an API path in the open project) holding `text`
(default empty) and emits `vault:created` (FR-10). Never replaces a file. Rejects,
carrying `pluginId`, with `vault/exists` (the name is taken), `vault/out-of-scope` (not
in a project, outside it, not `.md`/`.markdown`, or a name starting with a dot),
`vault/write-failed` (say, the folder is missing), or `plugin/unavailable`. For the vault
codes the kernel has already shown "Couldn't create <name>: <reason>.", and a handler
that lets the rejection through is not failed for it.

##### Parameters

###### path

`string`

###### text?

`string`

##### Returns

`Promise`\<`void`\>

##### Example

```ts
await api.vault.create('notes/ideas.md', '# Ideas\n')
```

#### createFolder()

> **createFolder**(`path`): `Promise`\<`void`\>

Creates one folder (its parent must exist); same rules and errors as `create`.

##### Parameters

###### path

`string`

##### Returns

`Promise`\<`void`\>

##### Example

```ts
await api.vault.createFolder('notes/archive')
```

#### rename()

> **rename**(`from`, `to`): `Promise`\<`void`\>

Renames or moves a document, an image, or a folder (a move is a rename into another
folder) and resolves once everything that follows is done (FR-10, AD-8, AD-17): the open
document, if moved, stays on the page with its undo and caret; every document whose
relative markdown links, image embeds, or reference definitions point into the old path
is rewritten through `vault.process` (only the destination's path changes, one undo
step in an open one), and a moved document's own relative links are re-pointed; then
every rename participant runs;
then "Updated links in N documents." shows when N > 0, and `vault:renamed` is emitted. A
document that fails to update gets its own notice; the move stands. Rejects, carrying
`pluginId`, with `vault/exists`, `vault/out-of-scope` (outside the project, the root, a
folder into itself, or a file changing kind), `vault/read-failed`, `vault/rename-failed`,
or `plugin/unavailable`; on a rejection nothing moved, and for the vault codes the
kernel has already shown its notice.

##### Parameters

###### from

`string`

###### to

`string`

##### Returns

`Promise`\<`void`\>

##### Example

```ts
await api.vault.rename('notes/ideas.md', 'notes/archive/ideas.md')
```

#### copy()

> **copy**(`from`, `to`): `Promise`\<`void`\>

Copies one document or image to a new path in the project (Story 13.5). The copy keeps
the file's kind (a document stays `.md`, an image an image) and nothing is ever
overwritten; no link anywhere changes, so a plugin that wants a link to point at the copy
edits the link itself. Folders can't be copied. The open document's unsaved edits are saved
first. Emits `vault:created` for the copy. Rejects, carrying `pluginId`, with
`vault/exists`, `vault/out-of-scope`, `vault/read-failed`, `vault/write-failed`, or
`plugin/unavailable`; for the vault codes the kernel has already shown its notice.

##### Parameters

###### from

`string`

###### to

`string`

##### Returns

`Promise`\<`void`\>

##### Example

```ts
await api.vault.copy('notes/cover.png', 'archive/cover.png')
```

#### trash()

> **trash**(`path`): `Promise`\<`void`\>

Moves a document, an image, or a folder (whole) to the OS trash; never a permanent delete
(FR-10). The open document's pending edits are saved first; if it was trashed, or sat in
a trashed folder, the page becomes the untitled page. Emits `vault:trashed`. Rejects,
carrying `pluginId`, with `vault/read-failed`, `vault/write-failed` (the trash refused it),
`vault/out-of-scope`, or `plugin/unavailable`; for the vault codes the kernel has already
shown its notice.

##### Parameters

###### path

`string`

##### Returns

`Promise`\<`void`\>

##### Example

```ts
await api.vault.trash('notes/old-draft.md')
```

#### onRename()

> **onRename**(`participant`): [`Disposable`](Disposable.md)

Registers a rename participant (see `RenameParticipant`): called once per rename or move,
after the kernel's own link rewrite, before `vault:renamed`. A throw fails the plugin the
usual way; the rename stands.

Returns a Disposable. The kernel disposes it when the plugin unloads or is turned off; dispose it earlier to stop.

##### Parameters

###### participant

[`RenameParticipant`](../type-aliases/RenameParticipant.md)

##### Returns

[`Disposable`](Disposable.md)

##### Example

```ts
api.vault.onRename(async (rename) => {
  await rewriteMyLinks(rename.from, rename.to)
})
```

#### search()

> **search**(`query`, `options?`): `Promise`\<[`SearchFileResult`](SearchFileResult.md)[]\>

Searches the open scope's markdown documents for `query` (FR-59, Story 2.10), the way find
matches (see `findInText`): a project's documents by `vault.list`'s walk rules, a loose
file only itself, nothing with nothing open. The open document's pending edits are saved
first, so its offsets match the editor. Files are read fresh off main's thread; nothing is
indexed or kept. Files that aren't UTF-8 (or UTF-16 with a BOM) or are over 8 MB are
skipped. Resolves to the documents with hits, in path order, at most
`MAX_SEARCH_MATCHES` hits in all; an empty query resolves to none without searching.
Rejects, carrying `pluginId`, with `vault/superseded` when a newer search started before
this one finished (drop it), `vault/out-of-scope` for a query over `MAX_SEARCH_QUERY`
characters, or `plugin/unavailable`. With `options.folder`, only documents inside that
project folder are searched (the cap of `MAX_SEARCH_MATCHES` then counts only its hits);
a folder outside the project or that is not a folder rejects `vault/out-of-scope` or
`vault/read-failed`.

##### Parameters

###### query

`string`

###### options?

[`VaultSearchOptions`](VaultSearchOptions.md)

##### Returns

`Promise`\<[`SearchFileResult`](SearchFileResult.md)[]\>

##### Example

```ts
const results = await api.vault.search('stormy night')
for (const file of results) console.log(file.path, file.matches.length)
```

#### query()

> **query**(`query`): `Promise`\<[`VaultQueryResult`](VaultQueryResult.md)\>

Asks the project index which documents match, by frontmatter, tag, or links (Story 9.27,
AD-17), without reading any file: a compendium listing every character costs the same in a
series as in a short book. Every given condition must hold; see `VaultQuery`. `linksTo` matches one exact path, while `backlinks` also accepts a folder. Resolves to
the documents sorted by path, at most `limit` (default 200, never more than
`MAX_QUERY_RESULTS`), with `truncated` set when more matched. The open document's pending
edits are not in the index until they are saved (call `saveNow` first); a document saved
just before the query is already included. In a loose file, only the open file can match.
Only relative markdown links and images are tracked; wikilinks and other link styles are
not (yet). Frontmatter is cut by `splitFrontmatter`, so a block over
`FRONTMATTER_MAX_LINES` lines is body text. Rejects, carrying `pluginId`, with
`vault/out-of-scope` for a malformed or oversized query, or `plugin/unavailable`.

##### Parameters

###### query

[`VaultQuery`](VaultQuery.md)

##### Returns

`Promise`\<[`VaultQueryResult`](VaultQueryResult.md)\>

##### Example

```ts
const { results } = await api.vault.query({ frontmatter: { type: 'character' }, tag: 'lead' })
for (const character of results) console.log(character.path, character.frontmatter.name)
```

#### backlinks()

> **backlinks**(`path`): `Promise`\<`string`[]\>

The documents whose relative links point at `path`, sorted by path (Story 9.27): what
links to this chapter, this character. A folder path matches links into it. Only relative
markdown links and images are tracked; wikilinks and other link styles are not (yet).
Resolves to `[]` in a loose file. Rejects `vault/out-of-scope` for a bad path, or
`plugin/unavailable`.

##### Parameters

###### path

`string`

##### Returns

`Promise`\<`string`[]\>

##### Example

```ts
const linkers = await api.vault.backlinks('chapters/one.md')
console.log(`${linkers.length} documents link to chapter one`)
```

#### order()

> **order**(`folder`): `Promise`\<`string`[]\>

The names in a project folder (files and folders; `''` is the root) in the project's own
order (Epic 46): the names the writer ordered by hand first, in that order, then the rest
by name with numbers compared as numbers. It is the same order the Files panel shows, so a
plugin that lists chapters or scenes never keeps a second one. Resolves to by-name order in
a loose file. Rejects `vault/out-of-scope` for a bad path, or `plugin/unavailable`.

##### Parameters

###### folder

`string`

##### Returns

`Promise`\<`string`[]\>

##### Example

```ts
const names = await api.vault.order('Manuscript')
console.log(`The first chapter is ${names[0]}`)
```

#### setOrder()

> **setOrder**(`folder`, `names`): `Promise`\<`void`\>

Saves the project's order for a folder (Epic 46): `names` are the files and folders to rank
first, in order; names left out follow by name, and an empty list clears the manual order.
It is kept in `.veneer/order.json`, which syncs and goes into history with the manuscript,
and follows renames, moves, and trashing. Emits `vault:order-changed`. Rejects
`vault/no-project` in a loose file, `vault/out-of-scope` for a bad path, or
`plugin/unavailable`.

##### Parameters

###### folder

`string`

###### names

`string`[]

##### Returns

`Promise`\<`void`\>

##### Example

```ts
await api.vault.setOrder('Manuscript', ['The Crossing', 'The Harbor'])
```

#### orders()

> **orders**(): `Promise`\<`Record`\<`string`, `string`[]\>\>

Every folder's saved manual order, as a map from folder path (`''` for the root) to the
names the writer ranked (Epic 46). Folders with no manual order are missing. Panels that
show the order use this and `vault:order-changed`; a plugin that only lists a folder uses
`order`. Resolves to `{}` in a loose file.

##### Returns

`Promise`\<`Record`\<`string`, `string`[]\>\>

##### Example

```ts
const orders = await api.vault.orders()
const hasManualOrder = (orders['Manuscript'] ?? []).length > 0
```

***

### workspace

> `readonly` **workspace**: [`WorkspaceApi`](WorkspaceApi.md)

Defined in: [index.ts:6343](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L6343)

The project and open document, and opening another (FR-10, AD-14).

***

### palette

> `readonly` **palette**: [`PaletteApi`](PaletteApi.md)

Defined in: [index.ts:6345](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L6345)

This plugin's declared palette providers (`contributes.paletteProviders`, FR-9).

***

### resources

> `readonly` **resources**: [`ResourcesApi`](ResourcesApi.md)

Defined in: [index.ts:6346](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L6346)

***

### settings

> `readonly` **settings**: [`SettingsApi`](SettingsApi.md)

Defined in: [index.ts:6348](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L6348)

This plugin's declared settings (`contributes.settings`, FR-44).

***

### surfaces

> `readonly` **surfaces**: [`SurfacesApi`](SurfacesApi.md)

Defined in: [index.ts:6350](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L6350)

This plugin's declared side-panel surfaces (`contributes.surfaces`, FR-7).

***

### providers

> `readonly` **providers**: [`ProvidersApi`](ProvidersApi.md)

Defined in: [index.ts:6352](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L6352)

The writer's models, for plugins that declare a provider tool (FR-34, AD-11).

***

### ai

> `readonly` **ai**: [`AiApi`](AiApi.md)

Defined in: [index.ts:6354](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L6354)

Whether the writer has AI features on, and changes to it (Epic 12).

***

### chat

> `readonly` **chat**: [`ChatApi`](ChatApi.md)

Defined in: [index.ts:6365](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L6365)

The project chat panel (Epic 33): open it, optionally with a skill loaded, and hear when a
session ends. A plugin cannot read the conversation or send turns; the writer is always the
one who sends. Added in 0.59.0.

#### Example

```ts
api.commands.handle('my-plugin:interview', () => api.chat.open({ skill: 'my-plugin:interview' }))
```

***

### plugins

> `readonly` **plugins**: [`PluginsApi`](PluginsApi.md)

Defined in: [index.ts:6375](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L6375)

What is installed, read-only (Epic 35): summaries and validated manifests of every plugin and
theme, never code or files. Added in 0.60.0.

#### Example

```ts
const names = (await api.plugins.list()).map((plugin) => plugin.name)
```

***

### speech

> `readonly` **speech**: [`SpeechApi`](SpeechApi.md)

Defined in: [index.ts:6387](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L6387)

Speech to text on this Mac (Epic 50): the kernel draws the listening state, asks for the model
and the microphone, and hands the plugin only the words. The manifest must declare `speech`.
Added in 0.67.0.

#### Example

```ts
const heard = await api.speech.listen()
if (heard !== null) console.log(heard.text)
```

***

### programs

> `readonly` **programs**: [`ProgramsApi`](ProgramsApi.md)

Defined in: [index.ts:6398](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L6398)

Run programs the writer has installed (Epic 51), with no shell, inside the project folder. The
manifest must declare each program in `programs`. Added in 0.68.0.

#### Example

```ts
const { found } = await api.programs.available('git')
if (found) console.log((await api.programs.run('git', ['status', '--short'])).stdout)
```

***

### compile

> `readonly` **compile**: [`CompileApi`](CompileApi.md)

Defined in: [index.ts:6410](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L6410)

Join a project's documents into one text in the order the Files panel shows, and write that
text as a Word file (Epic 54). The compile every book plugin shares: Fiction's Export
Manuscript, Nonfiction, and Pandoc Export all join the same way. Added in 0.71.0.

#### Example

```ts
const { markdown, parts } = await api.compile.join({ folders: ['Chapters'], headings: 'none' })
console.log(`${parts.length} chapters, ${markdown.length} characters`)
```

***

### yaml

> `readonly` **yaml**: [`YamlApi`](YamlApi.md)

Defined in: [index.ts:6420](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L6420)

YAML for plugins that cannot import this module's `parseYaml` and `stringifyYaml`: the same
functions. Added in 0.68.0.

#### Example

```ts
const data = api.yaml.parse('tags: [a, b]\n')
```

***

### markdown

> `readonly` **markdown**: [`MarkdownApi`](MarkdownApi.md)

Defined in: [index.ts:6430](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L6430)

Markdown to safe HTML for plugins that cannot import this module's `renderMarkdownHtml`: the
same function. Added in 0.74.0.

#### Example

```ts
const html = api.markdown.renderHtml('Hello *there*')
```

***

### net

> `readonly` **net**: [`NetApi`](NetApi.md)

Defined in: [index.ts:6432](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L6432)

The network, behind the writer's first-time consent (FR-51, AD-6).

***

### secrets

> `readonly` **secrets**: [`SecretsApi`](SecretsApi.md)

Defined in: [index.ts:6434](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L6434)

Secret storage scoped to this plugin (Story 9.8, AD-11).

***

### oauth

> `readonly` **oauth**: [`OAuthApi`](OAuthApi.md)

Defined in: [index.ts:6436](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L6436)

Sign in to a service through the browser; the tokens stay in main (0.78.0, AD-11).

***

### web

> `readonly` **web**: [`WebApi`](WebApi.md)

Defined in: [index.ts:6438](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L6438)

Open a website the manifest declares in a window of its own, on a login Veneer keeps (0.82.0).

***

### render

> `readonly` **render**: [`RenderApi`](RenderApi.md)

Defined in: [index.ts:6440](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L6440)

Draw things to pictures in main, such as a markdown table (0.82.0).

***

### context

> `readonly` **context**: [`ContextApi`](ContextApi.md)

Defined in: [index.ts:6442](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L6442)

Add a block to selection-box and chat calls, reading only the files you declared (0.84.0).

***

### sources

> `readonly` **sources**: [`SourcesApi`](SourcesApi.md)

Defined in: [index.ts:6444](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L6444)

Read-only folders the writer grants this plugin, outside the project (Story 27.1).

***

### widgets

> `readonly` **widgets**: [`WidgetsApi`](WidgetsApi.md)

Defined in: [index.ts:6446](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L6446)

Hand a widget's card its rows, refresh it, and tell the writer something changed (Epic 90, 0.88.0).

***

### projects

> `readonly` **projects**: [`ProjectsApi`](ProjectsApi.md)

Defined in: [index.ts:6448](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L6448)

The writer's list of projects, and summaries of them across projects (Epic 94, 0.91.0).

***

### export

> `readonly` **export**: [`ExportApi`](ExportApi.md)

Defined in: [index.ts:6450](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L6450)

Saving a produced file where the writer chooses (Story 9.8).

***

### clipboard

> `readonly` **clipboard**: [`ClipboardApi`](ClipboardApi.md)

Defined in: [index.ts:6452](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L6452)

The system clipboard, read and written through the app (Story 11.2, AD-6).

***

### sound

> `readonly` **sound**: [`SoundApi`](SoundApi.md)

Defined in: [index.ts:6454](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L6454)

Short sounds the plugin bundles (Story 28.2).

***

### history

> `readonly` **history**: [`HistoryApi`](HistoryApi.md)

Defined in: [index.ts:6456](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L6456)

Save points and history for the open project, kept as plain git (Story 9.13, AD-20).

***

### projectData

> `readonly` **projectData**: [`ProjectDataApi`](ProjectDataApi.md)

Defined in: [index.ts:6458](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L6458)

Structured data kept in the open project, per plugin (Story 9.26).

***

### projectFolder

> `readonly` **projectFolder**: [`ProjectFolderApi`](ProjectFolderApi.md)

Defined in: [index.ts:6460](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L6460)

The plugin's own folder under `.veneer/`, with nested JSON files (Epic 122, 0.103.0).

***

### reports

> `readonly` **reports**: [`ReportsApi`](ReportsApi.md)

Defined in: [index.ts:6462](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L6462)

A plugin's saved reports, a history per document, kept in the open project (Epic 104, 0.94.0).

***

### voiceEdits

> `readonly` **voiceEdits**: [`VoiceEditsApi`](VoiceEditsApi.md)

Defined in: [index.ts:6464](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L6464)

The edits the writer kept to AI text in a voice, read-only (Epic 112, 0.97.0).

***

### snapshots

> `readonly` **snapshots**: [`SnapshotsApi`](SnapshotsApi.md)

Defined in: [index.ts:6466](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L6466)

A document's kept copies from the last seven days, read only (Epic 128, 0.109.0).

## Methods

### notify()

> **notify**(`notice`): `void`

Defined in: [index.ts:6485](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L6485)

Tells the writer that a long job finished or failed, in a notice the kernel draws and
names after this plugin (Story 9.20, AD-21). One plain sentence, no modal, no focus taken,
and at most `NOTICE_LIMIT_PER_MINUTE` a minute: the rest are dropped. It needs no
permission beyond the plugin being on, and does nothing while it is off.

`action` adds one button that opens one of this plugin's declared surfaces. An empty or
longer-than-`MAX_NOTICE_MESSAGE` message, a multi-line one, or a bad action throws
`plugin/bad-notice`; an undeclared surface throws `plugin/undeclared-contribution`.

#### Parameters

##### notice

[`PluginNoticeRequest`](PluginNoticeRequest.md)

#### Returns

`void`

#### Example

```ts
api.notify({
  message: 'The manuscript export finished.',
  action: { label: 'Show', surface: 'my-plugin:exports' }
})
```
