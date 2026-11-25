# Interface: ItemsView

Defined in: [index.ts:2687](https://github.com/eristoddle/veneer/blob/5b2c11759af2cfb743730e3eed6a31f2f17a3bf8/packages/api/src/index.ts#L2687)

A view the kernel draws (AD-4): rows, keyboard, filtering, and focus are the kernel's. `list`
ignores `children`. `selectedId` marks the row that stands for "here" (the open file, the
current heading); the panel opens with focus on it.

## Properties

### kind

> **kind**: `"list"` \| `"tree"`

Defined in: [index.ts:2688](https://github.com/eristoddle/veneer/blob/5b2c11759af2cfb743730e3eed6a31f2f17a3bf8/packages/api/src/index.ts#L2688)

***

### items

> **items**: [`ViewItem`](ViewItem.md)[]

Defined in: [index.ts:2689](https://github.com/eristoddle/veneer/blob/5b2c11759af2cfb743730e3eed6a31f2f17a3bf8/packages/api/src/index.ts#L2689)

***

### rootHideActions?

> `optional` **rootHideActions?**: `string`[]

Defined in: [index.ts:2694](https://github.com/eristoddle/veneer/blob/5b2c11759af2cfb743730e3eed6a31f2f17a3bf8/packages/api/src/index.ts#L2694)

Like `ViewItem.hideActions`, for the root (the empty space of the panel, where a row action
runs with an empty row ID): the IDs of row actions not offered there right now.

***

### selectedId?

> `optional` **selectedId?**: `string`

Defined in: [index.ts:2695](https://github.com/eristoddle/veneer/blob/5b2c11759af2cfb743730e3eed6a31f2f17a3bf8/packages/api/src/index.ts#L2695)

***

### layout?

> `optional` **layout?**: `"rows"` \| `"cards"`

Defined in: [index.ts:2705](https://github.com/eristoddle/veneer/blob/5b2c11759af2cfb743730e3eed6a31f2f17a3bf8/packages/api/src/index.ts#L2705)

`cards` (Story 9.23) draws the items as a grid of cards (picture, label, one line of
`detail`) when the panel is at least 360px wide, and as rows when it is narrower. Default
`rows`. Keyboard, filtering, and row actions work the same either way. Card groups (Epic
46.2, 0.64.0): in a `tree` view, an item with `group: true` and `children` draws as a heading
across the grid with its children as cards under it (a chapter and its scenes). Clicking the
heading collapses it (`expanded`), and with `reorderable` a card moves among its group's
cards, or into another group, which reaches `surfaces.onReorder` with the new `parentId`.

***

### cardsWhenNarrow?

> `optional` **cardsWhenNarrow?**: `boolean`

Defined in: [index.ts:2710](https://github.com/eristoddle/veneer/blob/5b2c11759af2cfb743730e3eed6a31f2f17a3bf8/packages/api/src/index.ts#L2710)

With `layout: 'cards'`, true draws cards however narrow the panel is (Story 29.3): one
column below 520px, two from there. Default false: a panel under 360px draws rows.

***

### reorderable?

> `optional` **reorderable?**: `boolean`

Defined in: [index.ts:2717](https://github.com/eristoddle/veneer/blob/5b2c11759af2cfb743730e3eed6a31f2f17a3bf8/packages/api/src/index.ts#L2717)

True lets the writer rearrange the rows among their siblings (Story 9.24): drag a row, or
press Alt+Up / Alt+Down on the highlighted one. The kernel reorders nothing itself; each move
reaches `api.surfaces.onReorder`, and the view the plugin sets next is the truth. Off while
the writer's type-to-filter is active.

***

### empty?

> `optional` **empty?**: [`ViewEmptyState`](ViewEmptyState.md)

Defined in: [index.ts:2718](https://github.com/eristoddle/veneer/blob/5b2c11759af2cfb743730e3eed6a31f2f17a3bf8/packages/api/src/index.ts#L2718)

***

### input?

> `optional` **input?**: [`ViewInput`](ViewInput.md)

Defined in: [index.ts:2727](https://github.com/eristoddle/veneer/blob/5b2c11759af2cfb743730e3eed6a31f2f17a3bf8/packages/api/src/index.ts#L2727)

A text field the kernel draws above the rows (Story 2.10), e.g. a search box. Typing goes
to it, not to filtering the rows; each change reaches `api.surfaces.onInput`. `value` is
what the field holds: the kernel adopts it whenever a view brings a value different from
the previous view's, so a plugin clears the field by handing over `''`. Opening the panel
focuses the field; Down and Up move between it and the rows, and Enter in it opens the
highlighted row.

***

### note?

> `optional` **note?**: `string`

Defined in: [index.ts:2729](https://github.com/eristoddle/veneer/blob/5b2c11759af2cfb743730e3eed6a31f2f17a3bf8/packages/api/src/index.ts#L2729)

Quiet text under the rows, shown whether or not there are rows.

***

### noteAction?

> `optional` **noteAction?**: `object`

Defined in: [index.ts:2735](https://github.com/eristoddle/veneer/blob/5b2c11759af2cfb743730e3eed6a31f2f17a3bf8/packages/api/src/index.ts#L2735)

A small text button drawn after `note` (Epic 41), for something the note is about, such as
"Stop" beside "Searching…". Pressing it reaches `api.surfaces.onAction(surfaceId, id)`.
It is drawn only while `note` is set.

#### id

> **id**: `string`

#### label

> **label**: `string`
