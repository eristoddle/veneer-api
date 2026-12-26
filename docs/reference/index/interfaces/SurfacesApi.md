# Interface: SurfacesApi

Defined in: [index.ts:3411](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L3411)

A plugin's side-panel surfaces (FR-7, AD-4, AD-15). Every ID must be declared in this
plugin's `contributes.surfaces`; others throw `plugin/undeclared-contribution`. The kernel
decides when a panel opens and closes; showing a surface activates its plugin first.

## Methods

### setView()

> **setView**(`id`, `view`): `void`

Defined in: [index.ts:3424](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L3424)

Hands the kernel what the surface shows, replacing the previous view. Call it again with a
new view whenever the data changes. A malformed view throws `plugin/bad-view`.

#### Parameters

##### id

`string`

##### view

[`SurfaceView`](../type-aliases/SurfaceView.md)

#### Returns

`void`

#### Example

```ts
api.surfaces.setView('my-plugin:list', {
  kind: 'list',
  items: [{ id: 'a', label: 'Alpha' }, { id: 'b', label: 'Beta' }]
})
```

***

### setHeader()

> **setHeader**(`id`, `header`): `void`

Defined in: [index.ts:3442](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L3442)

Sets the header the kernel draws over a page or modal surface (Story 87.1): a title, a quiet
detail, a segmented switch, up to four action buttons, then Close. A switch pick or an action
press reaches `onAction` with the option's or action's ID; the kernel redraws the switch only
when you call `setHeader` again. `null` clears it (the manifest `title` shows alone). Side
panels ignore a header. A bad header throws `plugin/bad-view`. Added in 0.85.0.

#### Parameters

##### id

`string`

##### header

[`SurfaceHeader`](SurfaceHeader.md) \| `null`

#### Returns

`void`

#### Example

```ts
api.surfaces.setHeader('my-plugin:page', {
  title: 'Chapters',
  detail: '5 documents',
  switch: { options: [{ id: 'cards', label: 'Cards' }, { id: 'page', label: 'Page' }], value: 'cards' },
  actions: [{ id: 'up', label: 'Up', icon: 'arrow-up' }]
})
```

***

### onOpen()

> **onOpen**(`id`, `handler`): [`Disposable`](Disposable.md)

Defined in: [index.ts:3456](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L3456)

Called when the writer opens a row; the floating panel has already closed. Group rows never
reach it: they expand and collapse.

Returns a Disposable. The kernel disposes it when the plugin unloads or is turned off; dispose it earlier to stop.

#### Parameters

##### id

`string`

##### handler

[`SurfaceOpenHandler`](../type-aliases/SurfaceOpenHandler.md)

#### Returns

[`Disposable`](Disposable.md)

#### Example

```ts
api.surfaces.onOpen('my-plugin:list', (id) => {
  console.log(`Opened row ${id}`)
})
```

***

### onAction()

> **onAction**(`id`, `handler`): [`Disposable`](Disposable.md)

Defined in: [index.ts:3468](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L3468)

Called with the action's ID when the writer presses the view's `empty.action` button.
Returns a Disposable. The kernel disposes it when the plugin unloads or is turned off; dispose it earlier to stop.

#### Parameters

##### id

`string`

##### handler

(`actionId`) => `unknown`

#### Returns

[`Disposable`](Disposable.md)

#### Example

```ts
api.surfaces.onAction('my-plugin:list', (actionId) => {
  if (actionId === 'my-plugin:refresh') reload()
})
```

***

### onRefresh()

> **onRefresh**(`id`, `handler`): [`Disposable`](Disposable.md)

Defined in: [index.ts:3483](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L3483)

Called when the kernel wants a fresh view of the surface, e.g. before it draws it again.
Nothing about when or why: hand over a new view with `setView` if the data changed. A
first activation calls it only when `onload` handed over no view for the surface.

Returns a Disposable. The kernel disposes it when the plugin unloads or is turned off; dispose it earlier to stop.

#### Parameters

##### id

`string`

##### handler

() => `unknown`

#### Returns

[`Disposable`](Disposable.md)

#### Example

```ts
api.surfaces.onRefresh('my-plugin:list', async () => {
  api.surfaces.setView('my-plugin:list', { kind: 'list', items: await loadItems() })
})
```

***

### onRowAction()

> **onRowAction**(`id`, `handler`): [`Disposable`](Disposable.md)

Defined in: [index.ts:3497](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L3497)

Called when the writer finishes one of the surface's row actions (Story 2.8): from the
row's right-click menu, its key, or `beginRowAction`. See `RowActionHandler`.

Returns a Disposable. The kernel disposes it when the plugin unloads or is turned off; dispose it earlier to stop.

#### Parameters

##### id

`string`

##### handler

[`RowActionHandler`](../type-aliases/RowActionHandler.md)

#### Returns

[`Disposable`](Disposable.md)

#### Example

```ts
api.surfaces.onRowAction('my-plugin:list', async (actionId, rowId, value) => {
  if (actionId === 'my-plugin:new' && value) await api.vault.create(`${value}.md`)
})
```

***

### beginRowAction()

> **beginRowAction**(`id`, `actionId`, `rowId`): `void`

Defined in: [index.ts:3513](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L3513)

Starts a declared row action as if the writer had picked it on `rowId` (`''` for the
root): the kernel opens the surface's panel on that row and asks for the value. For
palette commands that act on the open document. An undeclared action throws
`plugin/undeclared-contribution`; a row that isn't in the view, or that the action doesn't
apply to, starts nothing.

#### Parameters

##### id

`string`

##### actionId

`string`

##### rowId

`string`

#### Returns

`void`

#### Example

```ts
api.commands.handle('my-plugin:rename-open', () => {
  const { document } = api.workspace.current()
  if (document) api.surfaces.beginRowAction('my-plugin:list', 'my-plugin:rename', document)
})
```

***

### onInput()

> **onInput**(`id`, `handler`): [`Disposable`](Disposable.md)

Defined in: [index.ts:3531](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L3531)

Called with the whole text of the view's input field (`ItemsView.input`) each time the
writer changes it (Story 2.10).

Returns a Disposable. The kernel disposes it when the plugin unloads or is turned off; dispose it earlier to stop.

#### Parameters

##### id

`string`

##### handler

(`value`) => `unknown`

#### Returns

[`Disposable`](Disposable.md)

#### Example

```ts
api.surfaces.onInput('my-plugin:search', async (value) => {
  api.surfaces.setView('my-plugin:search', {
    kind: 'list',
    items: await find(value),
    input: { placeholder: 'Search notes', value }
  })
})
```

***

### onReorder()

> **onReorder**(`id`, `handler`): [`Disposable`](Disposable.md)

Defined in: [index.ts:3553](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L3553)

Called when the writer moves a row in a `reorderable` view (Story 9.24), by dragging it or
with Alt+Up / Alt+Down. Set the next view to show the new order; a handler that sets none
leaves the list as it was.

Returns a Disposable. The kernel disposes it when the plugin unloads or is turned off; dispose it earlier to stop.

#### Parameters

##### id

`string`

##### handler

(`event`) => `unknown`

#### Returns

[`Disposable`](Disposable.md)

#### Example

```ts
const chapters = ['One', 'Two', 'Three']
api.surfaces.onReorder('my-plugin:chapters', ({ movedId, beforeId }) => {
  chapters.splice(chapters.indexOf(movedId), 1)
  chapters.splice(beforeId === null ? chapters.length : chapters.indexOf(beforeId), 0, movedId)
  api.surfaces.setView('my-plugin:chapters', {
    kind: 'list',
    reorderable: true,
    items: chapters.map((c) => ({ id: c, label: c }))
  })
})
```

***

### onItemEdit()

> **onItemEdit**(`id`, `handler`): [`Disposable`](Disposable.md)

Defined in: [index.ts:3570](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L3570)

Called when the writer edits a card's synopsis in place (Story 29.1): double-click it, or
press Enter on a focused card, then Enter to save (Shift+Enter is a new line, Escape
cancels, leaving the field saves). Only items with `editable.synopsis` can be edited. The
value may be empty. Set the next view to show the change.

Returns a Disposable. The kernel disposes it when the plugin unloads or is turned off; dispose it earlier to stop.

#### Parameters

##### id

`string`

##### handler

(`itemId`, `field`, `value`) => `unknown`

#### Returns

[`Disposable`](Disposable.md)

#### Example

```ts
const notes = new Map<string, string>()
api.surfaces.onItemEdit('my-plugin:scenes', (itemId, field, value) => {
  if (field === 'synopsis') notes.set(itemId, value)
})
```

***

### onCheck()

> **onCheck**(`id`, `handler`): [`Disposable`](Disposable.md)

Defined in: [index.ts:3591](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L3591)

Called when the writer ticks or unticks a row's checkbox (`ViewItem.checked`, 0.105.0): click
the box, or press Space on a highlighted row that has one. The handler gets the row's ID and
the new value. Only a row whose current view has `checked` counts. Set the next view to keep
or change the state; the kernel shows the new value until then.

Returns a Disposable. The kernel disposes it when the plugin unloads or is turned off; dispose it earlier to stop.

#### Parameters

##### id

`string`

##### handler

(`itemId`, `checked`) => `unknown`

#### Returns

[`Disposable`](Disposable.md)

#### Example

```ts
const left = new Set<string>()
api.surfaces.onCheck('my-plugin:files', (itemId, checked) => {
  if (checked) left.delete(itemId)
  else left.add(itemId)
})
```

***

### onFormChange()

> **onFormChange**(`id`, `handler`): [`Disposable`](Disposable.md)

Defined in: [index.ts:3616](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L3616)

Called when the writer changes a field of a `form` view (Story 9.25): text fields as they
type (debounced), the others at once. Set the next view to change the form; a handler that
sets none leaves it as it was.

Returns a Disposable. The kernel disposes it when the plugin unloads or is turned off; dispose it earlier to stop.

#### Parameters

##### id

`string`

##### handler

(`fieldId`, `value`) => `unknown`

#### Returns

[`Disposable`](Disposable.md)

#### Example

```ts
const character = { name: 'Mara', age: 34, hair: 'dark', tags: ['pilot'], alive: true }
api.surfaces.onFormChange('my-plugin:character', (fieldId, value) => {
  Object.assign(character, { [fieldId]: value })
  api.surfaces.setView('my-plugin:character', {
    kind: 'form',
    fields: [
      { id: 'name', type: 'text', label: 'Name', value: character.name },
      { id: 'age', type: 'number', label: 'Age', value: character.age },
      { id: 'tags', type: 'tags', label: 'Tags', value: character.tags },
      { id: 'alive', type: 'toggle', label: 'Alive', value: character.alive }
    ]
  })
})
```

***

### onFormSubmit()

> **onFormSubmit**(`id`, `handler`): [`Disposable`](Disposable.md)

Defined in: [index.ts:3643](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L3643)

Called with every field's value, by field ID, when the writer submits a `form` view with
Cmd+Enter or the submit button (Story 9.25).

Returns a Disposable. The kernel disposes it when the plugin unloads or is turned off; dispose it earlier to stop.

#### Parameters

##### id

`string`

##### handler

(`values`) => `unknown`

#### Returns

[`Disposable`](Disposable.md)

#### Example

```ts
api.surfaces.onFormSubmit('my-plugin:character', (values) => {
  const name = values.name
  api.surfaces.setView('my-plugin:character', {
    kind: 'form',
    submitLabel: 'Save',
    fields: [
      {
        id: 'name',
        type: 'text',
        label: 'Name',
        value: name,
        error: name === '' ? 'A character needs a name.' : undefined
      }
    ]
  })
})
```

***

### onDiffAction()

> **onDiffAction**(`id`, `handler`): [`Disposable`](Disposable.md)

Defined in: [index.ts:3665](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L3665)

Called when the writer chooses Accept or Reject on a change of a `diff` view (Story 9.16),
with the action and the change's `id`. The kernel changes nothing; set the next view to
show what is left to decide. A click can arrive after the plugin set a newer view, so the `id`
may name a change that is no longer shown: ignore an `id` you don't know.

Returns a Disposable. The kernel disposes it when the plugin unloads or is turned off; dispose it earlier to stop.

#### Parameters

##### id

`string`

##### handler

(`action`, `changeId`) => `unknown`

#### Returns

[`Disposable`](Disposable.md)

#### Example

```ts
const before = 'The quick brown fox'
let after = 'The fast brown fox'
api.surfaces.onDiffAction('my-plugin:compare', (action, changeId) => {
  if (action === 'accept') after = after.replace('fast', 'quick')
  const segments = wordDiff(before, after).map((s, i) =>
    s.kind === 'equal' ? s : { ...s, id: `c${i}` }
  )
  api.surfaces.setView('my-plugin:compare', { kind: 'diff', segments })
})
```

***

### show()

> **show**(`id`, `options?`): `void`

Defined in: [index.ts:3680](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L3680)

Opens the surface's panel with the surface selected and focus in it: on its input field
when the view has one, else on the highlighted row (Story 2.10). For a palette command
like "Search in Project". Already showing, it only takes focus.

#### Parameters

##### id

`string`

##### options?

###### focus?

`string`

#### Returns

`void`

#### Example

```ts
api.commands.handle('my-plugin:open-panel', () => api.surfaces.show('my-plugin:list', { focus: 'mara' }))
```

`options.focus` is a row ID: the panel opens with that row highlighted and scrolled into
view (a tree expands its ancestors). An unknown ID changes nothing. On a `read` view it is a
section ID: the view opens with that section scrolled to the top (0.85.0).

***

### close()

> **close**(`id`): `void`

Defined in: [index.ts:3692](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L3692)

Closes the surface if it is showing, and focus returns to the caret: a modal surface after
its job is done (Story 9.22), or a side panel that isn't pinned. Not showing, it does
nothing. A side the writer has pinned stays open, since only they unpin it, but focus still
returns to the caret, as Esc does on a pinned panel (Story 17.5).

#### Parameters

##### id

`string`

#### Returns

`void`

#### Example

```ts
api.surfaces.onOpen('my-plugin:browser', () => api.surfaces.close('my-plugin:browser'))
```

***

### closeSignal()

> **closeSignal**(`id`): `AbortSignal`

Defined in: [index.ts:3710](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L3710)

An `AbortSignal` that aborts when the surface stops showing: the writer closes it, another
surface takes its place, or the plugin calls `close`. Call it while the surface shows, and
pass the signal to `api.providers.complete`/`stream` so a slow reply is cancelled (the call
rejects with `canceled`) instead of reopening a window the writer closed. A surface that is
not showing when asked returns a signal that is already aborted. Each call gives a fresh
signal for the current showing. Added in 0.80.0.

#### Parameters

##### id

`string`

#### Returns

`AbortSignal`

#### Example

```ts
api.surfaces.onFormSubmit('my-plugin:ask', async () => {
  const signal = api.surfaces.closeSignal('my-plugin:ask')
  const reply = await api.providers.complete({ role: 'writing', messages: [] }, signal)
  api.surfaces.setView('my-plugin:ask', { kind: 'form', fields: [], note: reply })
})
```
