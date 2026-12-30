# Interface: ChecklistItem

Defined in: [index.ts:3169](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L3169)

One tick box of a `checklist` field (0.107.0).

## Properties

### value

> **value**: `string`

Defined in: [index.ts:3171](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L3171)

What the field's value holds when this item is ticked. Unique within the field.

***

### label

> **label**: `string`

Defined in: [index.ts:3173](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L3173)

The text beside the tick box.

***

### group?

> `optional` **group?**: `string`

Defined in: [index.ts:3178](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L3178)

A heading to list this item under (a folder, a source). Items with no group come first, with
no heading; each group has its own tick box that ticks or unticks all of its items.

***

### detail?

> `optional` **detail?**: `string`

Defined in: [index.ts:3180](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L3180)

A quiet second line in the caption type (a site, a size).
