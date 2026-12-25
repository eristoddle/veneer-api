# Interface: SurfaceContribution

Defined in: [index.ts:2569](https://github.com/eristoddle/veneer/blob/b214d54a07fae80db2990028b0331b11bc57b28f/packages/api/src/index.ts#L2569)

A side-panel surface contribution (FR-7, AD-4, AD-15). `id` is the full contribution ID,
`<pluginId>:<name>`; `title` names it for assistive tech and tooltips; `icon` is a Lucide icon
name in kebab case (`"folder"`, `"list-tree"`), which the kernel draws as the surface's tab (an
unknown name gets a generic icon); `side` is the panel it opens in. The kernel draws the
panel frame, the tab, and the rows; the plugin only hands it a view (`api.surfaces.setView`).

## Properties

### id

> **id**: `string`

Defined in: [index.ts:2570](https://github.com/eristoddle/veneer/blob/b214d54a07fae80db2990028b0331b11bc57b28f/packages/api/src/index.ts#L2570)

***

### title

> **title**: `string`

Defined in: [index.ts:2571](https://github.com/eristoddle/veneer/blob/b214d54a07fae80db2990028b0331b11bc57b28f/packages/api/src/index.ts#L2571)

***

### icon

> **icon**: `string`

Defined in: [index.ts:2572](https://github.com/eristoddle/veneer/blob/b214d54a07fae80db2990028b0331b11bc57b28f/packages/api/src/index.ts#L2572)

***

### side?

> `optional` **side?**: [`SurfaceSide`](../type-aliases/SurfaceSide.md)

Defined in: [index.ts:2578](https://github.com/eristoddle/veneer/blob/b214d54a07fae80db2990028b0331b11bc57b28f/packages/api/src/index.ts#L2578)

The panel it opens in. Optional since 0.49.0 (Story 20.1): leave it out and `scope` picks the
default (`project` is left, `file` is right). A surface with neither is refused. When both
are given, `side` wins. The writer can still move a panel, and the move is remembered.

***

### scope?

> `optional` **scope?**: [`SurfaceScope`](../type-aliases/SurfaceScope.md)

Defined in: [index.ts:2588](https://github.com/eristoddle/veneer/blob/b214d54a07fae80db2990028b0331b11bc57b28f/packages/api/src/index.ts#L2588)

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

Defined in: [index.ts:2593](https://github.com/eristoddle/veneer/blob/b214d54a07fae80db2990028b0331b11bc57b28f/packages/api/src/index.ts#L2593)

`wide` (Story 9.23) opens the panel at twice a side's width, for cards: the writer drags
its edge to resize it, and the width is remembered for this surface alone. Default `normal`.

***

### stayOpenOnOpen?

> `optional` **stayOpenOnOpen?**: `boolean`

Defined in: [index.ts:2600](https://github.com/eristoddle/veneer/blob/b214d54a07fae80db2990028b0331b11bc57b28f/packages/api/src/index.ts#L2600)

Opening a row (Enter or a click) keeps the panel open and focus where it is (Story 17.4), so
a list of hits can be stepped through: Enter opens the highlighted row and moves the
highlight to the next one, Shift+Enter to the previous (stopping at the ends). Esc closes the
panel as usual. Default false: opening closes a floating panel and returns the caret.

***

### staysOpen?

> `optional` **staysOpen?**: `boolean`

Defined in: [index.ts:2612](https://github.com/eristoddle/veneer/blob/b214d54a07fae80db2990028b0331b11bc57b28f/packages/api/src/index.ts#L2612)

The panel stays while the writer works in the page, for a panel that follows what they do
there. It opens beside the text as a pinned one does, and clicking or typing in the page does
not close it; its close button, its sidebar's toggle, and Esc with focus in it do. It is not a
pin: the writer's saved pins and the other panels are unchanged. Left and right panels only.
Default false. Added in 0.110.0.

#### Example

```ts
// manifest.json: { "id": "guide:guide", "title": "Guide", "icon": "list-checks", "side": "right", "staysOpen": true }
const stays: boolean = true
```

***

### acceptsFolderDrops?

> `optional` **acceptsFolderDrops?**: `boolean`

Defined in: [index.ts:2622](https://github.com/eristoddle/veneer/blob/b214d54a07fae80db2990028b0331b11bc57b28f/packages/api/src/index.ts#L2622)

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

Defined in: [index.ts:2624](https://github.com/eristoddle/veneer/blob/b214d54a07fae80db2990028b0331b11bc57b28f/packages/api/src/index.ts#L2624)

Actions on the surface's rows, drawn and run by the kernel (Story 2.8, AD-4).

***

### projectType?

> `optional` **projectType?**: `string`

Defined in: [index.ts:2634](https://github.com/eristoddle/veneer/blob/b214d54a07fae80db2990028b0331b11bc57b28f/packages/api/src/index.ts#L2634)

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

Defined in: [index.ts:2645](https://github.com/eristoddle/veneer/blob/b214d54a07fae80db2990028b0331b11bc57b28f/packages/api/src/index.ts#L2645)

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

Defined in: [index.ts:2647](https://github.com/eristoddle/veneer/blob/b214d54a07fae80db2990028b0331b11bc57b28f/packages/api/src/index.ts#L2647)

True when this feature needs an AI model; hidden while AI features are off.
