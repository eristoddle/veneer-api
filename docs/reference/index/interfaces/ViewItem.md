# Interface: ViewItem

Defined in: [index.ts:2575](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L2575)

## Properties

### id

> **id**: `string`

Defined in: [index.ts:2576](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L2576)

***

### label

> **label**: `string`

Defined in: [index.ts:2577](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L2577)

***

### children?

> `optional` **children?**: `ViewItem`[]

Defined in: [index.ts:2579](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L2579)

A tree row's children; the kernel indents them and collapses them with Left/Right.

***

### hideActions?

> `optional` **hideActions?**: `string`[]

Defined in: [index.ts:2586](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L2586)

The IDs of the surface's row actions (its own or contributed ones) not offered on this row
right now, e.g. "Sort by Name" on a folder with no manual order. The manifest still declares
every action; this only says which don't apply to this row. An unknown ID is ignored, and a
hidden action can't be started from its key either.

***

### group?

> `optional` **group?**: `boolean`

Defined in: [index.ts:2591](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L2591)

A group row, like a folder: Enter or a click expands or collapses it instead of opening it,
and the panel stays open. `onOpen` never receives a group row's ID.

***

### expanded?

> `optional` **expanded?**: `boolean`

Defined in: [index.ts:2596](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L2596)

Whether a tree row with children starts expanded (default true). Read only the first time
the kernel sees the row's ID; after that, the writer's own toggles win.

***

### kind?

> `optional` **kind?**: [`RowKind`](../type-aliases/RowKind.md)

Defined in: [index.ts:2598](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L2598)

What the row stands for; the surface's row actions for that kind apply to it.

***

### opens?

> `optional` **opens?**: `boolean`

Defined in: [index.ts:2603](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L2603)

False when Enter or a click only selects the row: the panel stays and `onOpen` never gets
it (an image in Files). Default true.

***

### keepsPanel?

> `optional` **keepsPanel?**: `boolean`

Defined in: [index.ts:2609](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L2609)

True keeps the panel open when the row is opened (Story 29.3): `onOpen` still gets it, and
the plugin shows what it likes, e.g. a folder that turns the panel into its own cards.
Default false: a floating panel closes after the row opens.

***

### detail?

> `optional` **detail?**: `string`

Defined in: [index.ts:2614](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L2614)

A second line in quieter, smaller text under the label (a search hit's snippet, Story
2.10). A row with an empty `label` shows only its detail.

***

### button?

> `optional` **button?**: `boolean`

Defined in: [index.ts:2621](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L2621)

True draws the row as a small button with its label, on its own line, with `detail` as a
caption under it, for an action that sits in a list ("Check for AI writing"). Pressing it
reaches `onOpen` like any row and keeps the panel open. It is a stop in the row list: Up and
Down reach it and Enter presses it. Cards ignore it. Added in 0.70.0.

***

### role?

> `optional` **role?**: [`ViewItemRole`](../type-aliases/ViewItemRole.md)

Defined in: [index.ts:2629](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L2629)

What kind of thing the row is, so a panel doesn't read as one wall of text. `'heading'`: a
section title (semibold, a step larger, space above), not clickable unless `opens` is set.
`'text'`: body to read (the reading face, a comfortable line height, wraps fully, never a
button). `'note'`: an instruction or explanation (smaller, muted, set in on a soft tint, an
aside). Without `role` the row draws as before. Unknown values are ignored. Added in 0.81.0.

***

### section?

> `optional` **section?**: `string`

Defined in: [index.ts:2635](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L2635)

Consecutive rows sharing the same `section` value draw on one soft tinted block, so a group
reads as one thing; a `heading` row in it titles it. Rows with no `section` draw as before.
Added in 0.81.0.

***

### inline?

> `optional` **inline?**: `boolean`

Defined in: [index.ts:2641](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L2641)

With `button`: consecutive inline buttons share one wrapping line (a button row) instead of
one line each, and `detail` becomes the button's tooltip rather than a caption. Left and
Right move between them. Added in 0.81.0.

***

### primary?

> `optional` **primary?**: `boolean`

Defined in: [index.ts:2643](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L2643)

With `button` and `inline`: draws the button with the accent fill; the others stay quiet. Added in 0.81.0.

***

### meter?

> `optional` **meter?**: `number`

Defined in: [index.ts:2649](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L2649)

A number from 0 to 1 (others are clamped): the kernel draws a thin fill bar under the row's text,
so a plugin shows a score or a share without drawing bars from block characters. It never
animates. Cards ignore it. Added in 0.70.0.

***

### marks?

> `optional` **marks?**: \[`number`, `number`\][]

Defined in: [index.ts:2651](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L2651)

Spans of `detail` (`[from, to]` offsets) drawn on the accent tint, e.g. matched words.

***

### depth?

> `optional` **depth?**: `number`

Defined in: [index.ts:2657](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L2657)

A list row's indent level (Story 2.11): an integer 0 to `MAX_LIST_DEPTH`, each level
indenting the row 10px, like an Outline heading under H1. Others are clamped; a tree
ignores it (its rows indent by nesting). Default 0.

***

### image?

> `optional` **image?**: `string`

Defined in: [index.ts:2663](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L2663)

A picture for a card (Story 9.23, `ItemsView.layout: 'cards'`): a path to an image inside
the project, such as `images/mara.png`. Remote URLs, `data:` URLs, files outside the
project, and missing files draw no picture. Rows ignore it.

***

### synopsis?

> `optional` **synopsis?**: `string`

Defined in: [index.ts:2668](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L2668)

A card's synopsis (Story 29.1): a few sentences drawn under the title, clamped to four
lines. Rows ignore it.

***

### cardLabel?

> `optional` **cardLabel?**: [`CardLabel`](CardLabel.md)

Defined in: [index.ts:2674](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L2674)

A card's label, such as a status: a color bar on the card's leading edge and the text first
in the tag row. `color` is a number 1 to 6 (the `--vn-label-*` tokens); without one the
host picks a color from the text, the same each time. Rows ignore it.

***

### tags?

> `optional` **tags?**: `string`[]

Defined in: [index.ts:2676](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L2676)

A card's tags, small chips under the synopsis. The first three show. Rows ignore them.

***

### secondOpinion?

> `optional` **secondOpinion?**: [`SecondOpinionOffer`](SecondOpinionOffer.md)

Defined in: [index.ts:2684](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L2684)

Offers a Second opinion on this row's work (a saved report, say). The kernel draws the row as
its own "Second opinion" button, keeps the panel open, and never passes the press to
`onOpen`: it asks the Second opinion model, then the first model, in the chat. The plugin
sends nothing itself; the writer's press does, after the send question. An offer with no
work is ignored. Lists only; cards ignore it. Added in 0.98.0.

***

### editable?

> `optional` **editable?**: `object`

Defined in: [index.ts:2690](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L2690)

What the writer may edit on the card. `synopsis: true` lets a double-click on the synopsis
(or Enter on a focused card) open a text field; the new text reaches
`api.surfaces.onItemEdit`.

#### synopsis?

> `optional` **synopsis?**: `boolean`
