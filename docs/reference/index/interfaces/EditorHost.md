# Interface: EditorHost

Defined in: [index.ts:4441](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L4441)

The kernel's only route to the editor (AD-18). The editor plugin registers a factory; the
kernel calls it once with the mount and talks to the result through these methods only.
Later stories add coordinates.

## Methods

### getFind()

> **getFind**(): [`EditorFindSnapshot`](EditorFindSnapshot.md)

Defined in: [index.ts:4442](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L4442)

#### Returns

[`EditorFindSnapshot`](EditorFindSnapshot.md)

***

### onFindChanged()

> **onFindChanged**(`listener`): [`Disposable`](Disposable.md)

Defined in: [index.ts:4443](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L4443)

#### Parameters

##### listener

(`snapshot`) => `void`

#### Returns

[`Disposable`](Disposable.md)

***

### setFindQuery()

> **setFindQuery**(`query`): `void`

Defined in: [index.ts:4445](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L4445)

Selects the first non-overlapping match at/after the caret, wrapping; origin `find`.

#### Parameters

##### query

`string`

#### Returns

`void`

***

### findNext()

> **findNext**(`backwards?`): `void`

Defined in: [index.ts:4446](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L4446)

#### Parameters

##### backwards?

`boolean`

#### Returns

`void`

***

### clearFind()

> **clearFind**(): `void`

Defined in: [index.ts:4448](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L4448)

Removes highlights without changing text, selection, or undo history.

#### Returns

`void`

***

### replaceFind()

> **replaceFind**(`text`): `void`

Defined in: [index.ts:4450](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L4450)

One isolated undo step; refuses read-only writes. Current replacement skips inserted text.

#### Parameters

##### text

`string`

#### Returns

`void`

***

### replaceAllFind()

> **replaceAllFind**(`text`): `void`

Defined in: [index.ts:4451](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L4451)

#### Parameters

##### text

`string`

#### Returns

`void`

***

### setDocument()

> **setDocument**(`text`): `void`

Defined in: [index.ts:4453](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L4453)

Replaces the whole document with `text` (`\n` line endings) and resets undo history.

#### Parameters

##### text

`string`

#### Returns

`void`

***

### setPlainText()?

> `optional` **setPlainText**(`on`): `void`

Defined in: [index.ts:4464](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L4464)

Draws the open document as plain text, with none of the markdown typing help: no list or
paragraph Enter, no smart quotes or dash substitutions, no `[[` link completion, and no front
matter. The kernel turns it on while a file of a plugin's `documentTypes` is open and off for
markdown; a plugin's own editing mode adds what that file type needs. Optional: a host
without it draws every document the same. Added in 0.69.0.

#### Parameters

##### on

`boolean`

#### Returns

`void`

#### Example

```ts
host.setPlainText?.(true)
```

***

### getText()

> **getText**(): `string`

Defined in: [index.ts:4465](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L4465)

#### Returns

`string`

***

### getSelection()

> **getSelection**(): [`EditorSelection`](EditorSelection.md)

Defined in: [index.ts:4466](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L4466)

#### Returns

[`EditorSelection`](EditorSelection.md)

***

### select()

> **select**(`from`, `to`): `void`

Defined in: [index.ts:4472](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L4472)

Selects `from`..`to` (clamped to the text) with origin `find`, so the selection pill never
rises, and scrolls it into view, revealing hidden source it touches like a find match
(Story 2.10). Text and undo history are untouched.

#### Parameters

##### from

`number`

##### to

`number`

#### Returns

`void`

***

### onSelectionChanged()

> **onSelectionChanged**(`listener`): [`Disposable`](Disposable.md)

Defined in: [index.ts:4473](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L4473)

#### Parameters

##### listener

(`selection`) => `void`

#### Returns

[`Disposable`](Disposable.md)

***

### coordsAtPos()

> **coordsAtPos**(`pos`): \{ `left`: `number`; `top`: `number`; `bottom`: `number`; \} \| `null`

Defined in: [index.ts:4479](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L4479)

Viewport pixel coordinates of the character edge at `pos` (clamped to the text): `left`, and
the line's `top` and `bottom`. Null when the position is not rendered or the view is hidden.
The kernel places the selection pill with it (FR-14, UX-DR11).

#### Parameters

##### pos

`number`

#### Returns

\{ `left`: `number`; `top`: `number`; `bottom`: `number`; \} \| `null`

***

### setHighlight()

> **setHighlight**(`from`, `to`): `void`

Defined in: [index.ts:4485](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L4485)

Marks `from`..`to` (clamped) with the selection tint whether or not the editor has focus,
so a selection stays visible while the selection card holds focus (UX-DR12). The mark
follows edits; text, selection, and undo history are untouched.

#### Parameters

##### from

`number`

##### to

`number`

#### Returns

`void`

***

### clearHighlight()

> **clearHighlight**(): `void`

Defined in: [index.ts:4487](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L4487)

Removes the mark `setHighlight` made.

#### Returns

`void`

***

### readableSentences()?

> `optional` **readableSentences**(`from`, `to`, `skip?`): [`ReadableSentence`](ReadableSentence.md)[]

Defined in: [index.ts:4497](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L4497)

The sentences of the document that overlap `from`..`to` (clamped), in order, as a listener
would hear them (see `ReadableSentence`). The kernel's reader asks for them; a plugin has no
use for it. Optional (API 0.79.0): a host without it cannot be read aloud.

#### Parameters

##### from

`number`

##### to

`number`

##### skip?

readonly `object`[]

Stretches left out of the spoken text (`SpeechReadOptions.skip`, API 0.86.0).

#### Returns

[`ReadableSentence`](ReadableSentence.md)[]

#### Example

```ts
const sentences = host.readableSentences?.(0, host.getText().length) ?? []
expect(Array.isArray(sentences)).toBe(true)
```

***

### setReading()?

> `optional` **setReading**(`range`): `void`

Defined in: [index.ts:4512](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L4512)

Tints `range` as the sentence being read aloud and scrolls it into view, without moving the
caret or the selection or touching the text and undo history. The tint follows edits. `null`
removes it. Optional (API 0.79.0).

#### Parameters

##### range

\{ `from`: `number`; `to`: `number`; \} \| `null`

#### Returns

`void`

#### Example

```ts
host.setReading?.({ from: 0, to: 12 })
host.setReading?.(null)
```

***

### onChangedRanges()?

> `optional` **onChangedRanges**(`listener`): [`Disposable`](Disposable.md)

Defined in: [index.ts:4523](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L4523)

Fires after every document change from any source with where the text changed (see
`ChangedRange`), so a position held across the change can follow it. Not fired by
`setDocument`. Optional (API 0.79.0). The returned `Disposable` stops the listener when
disposed.

#### Parameters

##### listener

(`changes`) => `void`

#### Returns

[`Disposable`](Disposable.md)

#### Example

```ts
const sub = host.onChangedRanges?.((changes) => expect(changes.length > 0).toBe(true))
sub?.dispose()
```

***

### onTyping()

> **onTyping**(`listener`): [`Disposable`](Disposable.md)

Defined in: [index.ts:4525](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L4525)

Fires when the writer changes the text (typing, deleting, pasting).

#### Parameters

##### listener

() => `void`

#### Returns

[`Disposable`](Disposable.md)

***

### onKeystroke()?

> `optional` **onKeystroke**(`listener`): [`Disposable`](Disposable.md)

Defined in: [index.ts:4532](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L4532)

Fires for the writer's own keystrokes in the page, never with the text (Story 28.3): a
character (or Space), Enter, or Backspace or Delete. Not for shortcuts, undo, paste, or an
applied result, and only while the page has focus. Optional: a host without it gives
`api.editor.onTyping` nothing.

#### Parameters

##### listener

(`kind`, `detail`) => `void`

#### Returns

[`Disposable`](Disposable.md)

***

### onChanged()

> **onChanged**(`listener`): [`Disposable`](Disposable.md)

Defined in: [index.ts:4537](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L4537)

Fires after every document change from any source: typing, undo, paste, a plugin edit.
Not fired by `setDocument`. The kernel's autosave hangs off this (AD-8).

#### Parameters

##### listener

() => `void`

#### Returns

[`Disposable`](Disposable.md)

***

### linkAtCaret()

> **linkAtCaret**(): `string` \| `null`

Defined in: [index.ts:4542](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L4542)

The destination of the link under the caret (`[text](dest)`, `[text][ref]` resolved through
its definition, an autolink, or a bare URL), as written, or null. Story 9.1.

#### Returns

`string` \| `null`

***

### onLinkFollowed()

> **onLinkFollowed**(`listener`): [`Disposable`](Disposable.md)

Defined in: [index.ts:4547](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L4547)

Fires with a link's destination when the writer Cmd/Ctrl-clicks it. A plain click only places
the cursor and never fires this. The kernel decides what following means (Story 9.1).

#### Parameters

##### listener

(`destination`) => `void`

#### Returns

[`Disposable`](Disposable.md)

***

### applyResult()

> **applyResult**(`changes`, `source`): `void`

Defined in: [index.ts:4554](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L4554)

Applies `changes` (see `TextChange`; checked with `checkTextChanges`) as one transaction
and exactly one undo step that never merges with the writer's typing before or after it,
tagged with `source` (e.g. `plugin:<id>`) (AD-8, AD-18). Fires `onChanged`, not
`onTyping`. Throws `editor/bad-change` for out-of-range, unsorted, or overlapping changes.

#### Parameters

##### changes

[`TextChange`](TextChange.md)[]

##### source

`string`

#### Returns

`void`

***

### setReadOnly()

> **setReadOnly**(`on`): `void`

Defined in: [index.ts:4556](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L4556)

Turns read-only on or off: the editor still shows the text but takes no edits.

#### Parameters

##### on

`boolean`

#### Returns

`void`

***

### setMode()

> **setMode**(`extension`): `void`

Defined in: [index.ts:4566](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L4566)

Draws the document with an editing mode's extension set (see `EditingModeExtension`),
replacing the previous mode's (FR-12, AD-7). Only how the text is drawn changes: no new
state, no document change, so undo history survives and `onChanged` doesn't fire.
`setDocument` keeps the current mode. Throws, leaving the previous mode in place, only for
errors raised synchronously by the reconfigure (an invalid extension value, a throwing
`StateField.create`); CM6 catches and only logs errors in view plugins and decoration
providers. The kernel calls it; plugins use `api.editor.registerMode`.

#### Parameters

##### extension

`unknown`

#### Returns

`void`

***

### setBlockRenderers()

> **setBlockRenderers**(`entries`): `void`

Defined in: [index.ts:4573](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L4573)

Replaces the available fenced-block renderers (Story 9.4, AD-19). The editor asks the one
that best matches each top-level fenced block (see `BlockRendererContribution`) and draws its
result without changing the text or the undo history. The kernel calls it when a renderer
registers or goes away, and when a host mounts.

#### Parameters

##### entries

[`BlockRendererEntry`](BlockRendererEntry.md)[]

#### Returns

`void`

***

### setSyntax()

> **setSyntax**(`entries`): `void`

Defined in: [index.ts:4580](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L4580)

Replaces the available syntax contributions (Story 22.4): the editor draws their patterns
over the lines in view and asks the rendering ones for their views, without changing the
text or the undo history. The kernel calls it when a plugin's syntax registers or goes away,
and when a host mounts.

#### Parameters

##### entries

[`SyntaxEntry`](SyntaxEntry.md)[]

#### Returns

`void`

***

### setMarks()

> **setMarks**(`owner`, `setId`, `marks`): `void`

Defined in: [index.ts:4588](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L4588)

Draws a plugin's marks over the real text (Story 9.17): a tint and an underline per kind, no
borders. `owner` is the plugin ID and `setId` the plugin's name for the set; setting a set
replaces its previous marks, and an empty list clears it. Ranges are clamped to the text, the
marks follow edits, and the text, selection, and undo history are untouched. `setDocument`
drops every mark.

#### Parameters

##### owner

`string`

##### setId

`string`

##### marks

[`Mark`](Mark.md)[]

#### Returns

`void`

***

### clearMarks()

> **clearMarks**(`owner`): `void`

Defined in: [index.ts:4590](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L4590)

Removes every mark of `owner`'s sets.

#### Parameters

##### owner

`string`

#### Returns

`void`

***

### setTextStyles()?

> `optional` **setTextStyles**(`owner`, `setId`, `styles`): `void`

Defined in: [index.ts:4599](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L4599)

Draws a plugin's text styles over the real text (Story 53.3, AD-7): line layout (indent,
width, alignment, typewriter face) and inline weight, capitals, and dimming from a closed
vocabulary (see `TextStyle`). Setting a set replaces its previous styles, and an empty list
clears it. The styles follow edits until the plugin sets them again; the text, selection,
and undo history are untouched. `setDocument` drops every set. Optional (API 0.69.0): a host
without it draws plain lines.

#### Parameters

##### owner

`string`

##### setId

`string`

##### styles

[`TextStyle`](TextStyle.md)[]

#### Returns

`void`

***

### clearTextStyles()?

> `optional` **clearTextStyles**(`owner`): `void`

Defined in: [index.ts:4601](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L4601)

Removes every text style of `owner`'s sets. Optional like `setTextStyles`.

#### Parameters

##### owner

`string`

#### Returns

`void`

***

### setLineNotes()?

> `optional` **setLineNotes**(`owner`, `setId`, `notes`): `void`

Defined in: [index.ts:4607](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L4607)

Draws a plugin's line notes in the page margin (API 0.87.0): faint text at the right edge beside
a line, or at the line's end when the window leaves no margin. Setting a set replaces it; an
empty list clears it. Notes follow edits and `setDocument` drops every set. Optional.

#### Parameters

##### owner

`string`

##### setId

`string`

##### notes

[`LineNote`](LineNote.md)[]

#### Returns

`void`

***

### clearLineNotes()?

> `optional` **clearLineNotes**(`owner`): `void`

Defined in: [index.ts:4609](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L4609)

Removes every line note of `owner`'s sets. Optional like `setLineNotes`.

#### Parameters

##### owner

`string`

#### Returns

`void`

***

### setInputHooks()?

> `optional` **setInputHooks**(`hooks`): `void`

Defined in: [index.ts:4617](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L4617)

Hands the editor the hooks it asks while a plugin's own file type is open (Story 53.4): `key`
when the writer presses Enter, Tab, or Shift-Tab (an answer is applied as one transaction and
the key does nothing else) and `complete` after each change (an answer is drawn as a popup
list under the caret, never as ghost text; Enter or Tab writes the chosen row, Esc closes
it). `null` removes them. Optional (API 0.69.0): a host without it types as usual.

#### Parameters

##### hooks

[`EditorInputHooks`](EditorInputHooks.md) \| `null`

#### Returns

`void`

***

### onMarkClick()

> **onMarkClick**(`listener`): [`Disposable`](Disposable.md)

Defined in: [index.ts:4619](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L4619)

Fires when the writer plainly clicks a mark: the caret still moves.

#### Parameters

##### listener

(`owner`, `setId`, `markId`) => `void`

#### Returns

[`Disposable`](Disposable.md)

***

### focus()

> **focus**(): `void`

Defined in: [index.ts:4620](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L4620)

#### Returns

`void`

***

### destroy()

> **destroy**(): `void`

Defined in: [index.ts:4622](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L4622)

Tears the editor down and removes it from the mount.

#### Returns

`void`
