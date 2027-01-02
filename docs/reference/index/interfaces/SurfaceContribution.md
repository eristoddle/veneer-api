# Interface: SurfaceContribution

Defined in: [index.ts:2676](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L2676)

A side-panel surface contribution (FR-7, AD-4, AD-15). `id` is the full contribution ID,
`<pluginId>:<name>`; `title` names it for assistive tech and tooltips; `icon` is a Lucide icon
name in kebab case (`"folder"`, `"list-tree"`), which the kernel draws as the surface's tab (an
unknown name gets a generic icon); `side` is the panel it opens in. The kernel draws the
panel frame, the tab, and the rows; the plugin only hands it a view (`api.surfaces.setView`).

## Properties

### id

> **id**: `string`

Defined in: [index.ts:2677](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L2677)

***

### title

> **title**: `string`

Defined in: [index.ts:2678](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L2678)

***

### icon

> **icon**: `string`

Defined in: [index.ts:2679](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L2679)

***

### side?

> `optional` **side?**: [`SurfaceSide`](../type-aliases/SurfaceSide.md)

Defined in: [index.ts:2685](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L2685)

The panel it opens in. Optional since 0.49.0 (Story 20.1): leave it out and `scope` picks the
default (`project` is left, `file` is right). A surface with neither is refused. When both
are given, `side` wins. The writer can still move a panel, and the move is remembered.

***

### scope?

> `optional` **scope?**: [`SurfaceScope`](../type-aliases/SurfaceScope.md)

Defined in: [index.ts:2695](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L2695)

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

Defined in: [index.ts:2701](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L2701)

`wide` (Story 9.23) opens the panel at twice a side's default width, for cards, while the
writer has never sized that side. Once they drag an edge, every panel on the side uses their
width, wide ones too; a double-click on the edge goes back. Default `normal`.

***

### stayOpenOnOpen?

> `optional` **stayOpenOnOpen?**: `boolean`

Defined in: [index.ts:2708](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L2708)

Opening a row (Enter or a click) keeps the panel open and focus where it is (Story 17.4), so
a list of hits can be stepped through: Enter opens the highlighted row and moves the
highlight to the next one, Shift+Enter to the previous (stopping at the ends). Esc closes the
panel as usual. Default false: opening closes a floating panel and returns the caret.

***

### staysOpen?

> `optional` **staysOpen?**: `boolean`

Defined in: [index.ts:2720](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L2720)

The panel stays while the writer works in the page, for a panel that follows what they do
there. Clicking or typing in the page does not close it (its close button, sidebar toggle, and
Esc in it do). It lies over the page like any panel: only a pinned side moves the text. It is
not a pin, and the writer's pins and other panels are unchanged. Left and right panels only.
Default false. Added in 0.110.0.

#### Example

```ts
// manifest.json: { "id": "guide:guide", "title": "Guide", "icon": "list-checks", "side": "right", "staysOpen": true }
const stays: boolean = true
```

***

### acceptsFolderDrops?

> `optional` **acceptsFolderDrops?**: `boolean`

Defined in: [index.ts:2730](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L2730)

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

Defined in: [index.ts:2732](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L2732)

Actions on the surface's rows, drawn and run by the kernel (Story 2.8, AD-4).

***

### projectType?

> `optional` **projectType?**: `string`

Defined in: [index.ts:2742](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L2742)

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

Defined in: [index.ts:2753](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L2753)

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

Defined in: [index.ts:2755](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L2755)

True when this feature needs an AI model; hidden while AI features are off.

***

### mainPanel?

> `optional` **mainPanel?**: [`MainPanel`](MainPanel.md)

Defined in: [index.ts:2764](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L2764)

Makes this the main panel for a kind of project: the kernel draws up to four of the project's
panel buttons (`ProjectMenuPlace.panel`) at its top, with More for the rest. Added in 0.111.0.

#### Example

```ts
// manifest.json: { "id": "docs:tree", "title": "Docs", "icon": "folder", "scope": "project", "mainPanel": { "projectType": "docs/site" } }
const main: MainPanel = { projectType: 'docs/site' }
```
