# Interface: DiffView

Defined in: [index.ts:3293](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L3293)

A diff (Story 9.16): the segments of `wordDiff`, drawn in the page's type. Insertions sit on
the `change` kind tint and are underlined; deletions sit on the `flag` tint and are struck
through (a plugin never passes a color). A change with an `id` shows Accept and Reject; they
reach `api.surfaces.onDiffAction` with that ID. The kernel applies nothing itself: the plugin
sets the next view. The text scrolls and selects like any other. Works in a panel, the modal,
and a split's detail.

## Properties

### kind

> **kind**: `"diff"`

Defined in: [index.ts:3294](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L3294)

***

### segments

> **segments**: [`DiffSegment`](DiffSegment.md)[]

Defined in: [index.ts:3295](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L3295)

***

### note?

> `optional` **note?**: `string`

Defined in: [index.ts:3297](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L3297)

A line above the diff in the caption type.
