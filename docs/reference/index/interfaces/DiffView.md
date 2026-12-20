# Interface: DiffView

Defined in: [index.ts:3165](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L3165)

A diff (Story 9.16): the segments of `wordDiff`, drawn in the page's type. Insertions sit on
the `change` kind tint and are underlined; deletions sit on the `flag` tint and are struck
through (a plugin never passes a color). A change with an `id` shows Accept and Reject; they
reach `api.surfaces.onDiffAction` with that ID. The kernel applies nothing itself: the plugin
sets the next view. The text scrolls and selects like any other. Works in a panel, the modal,
and a split's detail.

## Properties

### kind

> **kind**: `"diff"`

Defined in: [index.ts:3166](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L3166)

***

### segments

> **segments**: [`DiffSegment`](DiffSegment.md)[]

Defined in: [index.ts:3167](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L3167)

***

### note?

> `optional` **note?**: `string`

Defined in: [index.ts:3169](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L3169)

A line above the diff in the caption type.
