# Interface: ChecklistItem

Defined in: [index.ts:3168](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L3168)

One tick box of a `checklist` field (0.107.0).

## Properties

### value

> **value**: `string`

Defined in: [index.ts:3170](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L3170)

What the field's value holds when this item is ticked. Unique within the field.

***

### label

> **label**: `string`

Defined in: [index.ts:3172](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L3172)

The text beside the tick box.

***

### group?

> `optional` **group?**: `string`

Defined in: [index.ts:3177](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L3177)

A heading to list this item under (a folder, a source). Items with no group come first, with
no heading; each group has its own tick box that ticks or unticks all of its items.

***

### detail?

> `optional` **detail?**: `string`

Defined in: [index.ts:3179](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L3179)

A quiet second line in the caption type (a site, a size).
