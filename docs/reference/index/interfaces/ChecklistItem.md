# Interface: ChecklistItem

Defined in: [index.ts:2938](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L2938)

One tick box of a `checklist` field (0.107.0).

## Properties

### value

> **value**: `string`

Defined in: [index.ts:2940](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L2940)

What the field's value holds when this item is ticked. Unique within the field.

***

### label

> **label**: `string`

Defined in: [index.ts:2942](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L2942)

The text beside the tick box.

***

### group?

> `optional` **group?**: `string`

Defined in: [index.ts:2947](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L2947)

A heading to list this item under (a folder, a source). Items with no group come first, with
no heading; each group has its own tick box that ticks or unticks all of its items.

***

### detail?

> `optional` **detail?**: `string`

Defined in: [index.ts:2949](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L2949)

A quiet second line in the caption type (a site, a size).
