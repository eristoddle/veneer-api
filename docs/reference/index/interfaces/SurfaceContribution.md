# Interface: SurfaceContribution

Defined in: [index.ts:2378](https://github.com/eristoddle/veneer/blob/5b2c11759af2cfb743730e3eed6a31f2f17a3bf8/packages/api/src/index.ts#L2378)

A side-panel surface contribution (FR-7, AD-4, AD-15). `id` is the full contribution ID,
`<pluginId>:<name>`; `title` names it for assistive tech and tooltips; `icon` is a Lucide icon
name in kebab case (`"folder"`, `"list-tree"`), which the kernel draws as the surface's tab (an
unknown name gets a generic icon); `side` is the panel it opens in. The kernel draws the
panel frame, the tab, and the rows; the plugin only hands it a view (`api.surfaces.setView`).

## Properties

### id

> **id**: `string`

Defined in: [index.ts:2379](https://github.com/eristoddle/veneer/blob/5b2c11759af2cfb743730e3eed6a31f2f17a3bf8/packages/api/src/index.ts#L2379)

***

### title

> **title**: `string`

Defined in: [index.ts:2380](https://github.com/eristoddle/veneer/blob/5b2c11759af2cfb743730e3eed6a31f2f17a3bf8/packages/api/src/index.ts#L2380)

***

### icon

> **icon**: `string`

Defined in: [index.ts:2381](https://github.com/eristoddle/veneer/blob/5b2c11759af2cfb743730e3eed6a31f2f17a3bf8/packages/api/src/index.ts#L2381)

***

### side?

> `optional` **side?**: [`SurfaceSide`](../type-aliases/SurfaceSide.md)

Defined in: [index.ts:2387](https://github.com/eristoddle/veneer/blob/5b2c11759af2cfb743730e3eed6a31f2f17a3bf8/packages/api/src/index.ts#L2387)

The panel it opens in. Optional since 0.49.0 (Story 20.1): leave it out and `scope` picks the
default (`project` is left, `file` is right). A surface with neither is refused. When both
are given, `side` wins. The writer can still move a panel, and the move is remembered.

***

### scope?

> `optional` **scope?**: [`SurfaceScope`](../type-aliases/SurfaceScope.md)

Defined in: [index.ts:2397](https://github.com/eristoddle/veneer/blob/5b2c11759af2cfb743730e3eed6a31f2f17a3bf8/packages/api/src/index.ts#L2397)

Whether the panel is about the whole project (`project`: left, like Files and Search) or the
file being written (`file`: right, like Outline and Properties). With no `side`, this sets
where the panel first opens; with a `side`, it only describes the panel. Added in 0.49.0.

#### Example

```ts
// manifest.json: { "id": "notes:days", "title": "Days", "icon": "calendar", "scope": "project" }
const scope: SurfaceScope = 'project'
```

***

### width?

> `optional` **width?**: [`SurfaceWidth`](../type-aliases/SurfaceWidth.md)

Defined in: [index.ts:2402](https://github.com/eristoddle/veneer/blob/5b2c11759af2cfb743730e3eed6a31f2f17a3bf8/packages/api/src/index.ts#L2402)

`wide` (Story 9.23) opens the panel at twice a side's width, for cards: the writer drags
its edge to resize it, and the width is remembered for this surface alone. Default `normal`.

***

### stayOpenOnOpen?

> `optional` **stayOpenOnOpen?**: `boolean`

Defined in: [index.ts:2409](https://github.com/eristoddle/veneer/blob/5b2c11759af2cfb743730e3eed6a31f2f17a3bf8/packages/api/src/index.ts#L2409)

Opening a row (Enter or a click) keeps the panel open and focus where it is (Story 17.4), so
a list of hits can be stepped through: Enter opens the highlighted row and moves the
highlight to the next one, Shift+Enter to the previous (stopping at the ends). Esc closes the
panel as usual. Default false: opening closes a floating panel and returns the caret.

***

### acceptsFolderDrops?

> `optional` **acceptsFolderDrops?**: `boolean`

Defined in: [index.ts:2419](https://github.com/eristoddle/veneer/blob/5b2c11759af2cfb743730e3eed6a31f2f17a3bf8/packages/api/src/index.ts#L2419)

A tree whose rows are project paths takes a drop on a folder row (or the empty space, the top
level) as "move it there": `onReorder` then hears a `parentId` for the folder. Default false.
Added in 0.73.0.

#### Example

```ts
// manifest.json: { "id": "docs:tree", "title": "Docs", "icon": "folder", "scope": "project", "acceptsFolderDrops": true }
const accepts: boolean = true
```

***

### rowActions?

> `optional` **rowActions?**: [`RowActionContribution`](RowActionContribution.md)[]

Defined in: [index.ts:2421](https://github.com/eristoddle/veneer/blob/5b2c11759af2cfb743730e3eed6a31f2f17a3bf8/packages/api/src/index.ts#L2421)

Actions on the surface's rows, drawn and run by the kernel (Story 2.8, AD-4).

***

### projectType?

> `optional` **projectType?**: `string`

Defined in: [index.ts:2431](https://github.com/eristoddle/veneer/blob/5b2c11759af2cfb743730e3eed6a31f2f17a3bf8/packages/api/src/index.ts#L2431)

Show this panel only in a project of this type (a full id, `<pluginId>/<type>`) or a type
that `extends` it. In a project with another type, or none, its tab is not drawn. Commands
are not gated. Added in 0.58.0.

#### Example

```ts
// manifest.json: { "id": "notes:board", "title": "Board", "icon": "kanban", "scope": "project", "projectType": "notes/notes-project" }
const type: string = 'notes/notes-project'
```

***

### extensions?

> `optional` **extensions?**: `string`[]

Defined in: [index.ts:2442](https://github.com/eristoddle/veneer/blob/5b2c11759af2cfb743730e3eed6a31f2f17a3bf8/packages/api/src/index.ts#L2442)

Show this panel (and its "Show X" palette entry) only while the open document's extension is
one of these: 1 to 4 lowercase extensions, never `md` or `markdown`. With no document open
its tab is not drawn. A panel that was open comes back when such a document shows again.
Added in 0.75.0.

#### Example

```ts
// manifest.json: { "id": "script:scenes", "title": "Scenes", "icon": "list", "extensions": ["fountain"] }
const surface: Pick<SurfaceContribution, 'extensions'> = { extensions: ['fountain'] }
```

***

### usesAI?

> `optional` **usesAI?**: `boolean`

Defined in: [index.ts:2444](https://github.com/eristoddle/veneer/blob/5b2c11759af2cfb743730e3eed6a31f2f17a3bf8/packages/api/src/index.ts#L2444)

True when this feature needs an AI model; hidden while AI features are off.
