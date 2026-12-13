# Interface: ChecklistItem

Defined in: [index.ts:2932](https://github.com/eristoddle/veneer/blob/0389e4afce2718c345f93c7ecf099f3608032e30/packages/api/src/index.ts#L2932)

One tick box of a `checklist` field (0.107.0).

## Properties

### value

> **value**: `string`

Defined in: [index.ts:2934](https://github.com/eristoddle/veneer/blob/0389e4afce2718c345f93c7ecf099f3608032e30/packages/api/src/index.ts#L2934)

What the field's value holds when this item is ticked. Unique within the field.

***

### label

> **label**: `string`

Defined in: [index.ts:2936](https://github.com/eristoddle/veneer/blob/0389e4afce2718c345f93c7ecf099f3608032e30/packages/api/src/index.ts#L2936)

The text beside the tick box.

***

### group?

> `optional` **group?**: `string`

Defined in: [index.ts:2941](https://github.com/eristoddle/veneer/blob/0389e4afce2718c345f93c7ecf099f3608032e30/packages/api/src/index.ts#L2941)

A heading to list this item under (a folder, a source). Items with no group come first, with
no heading; each group has its own tick box that ticks or unticks all of its items.

***

### detail?

> `optional` **detail?**: `string`

Defined in: [index.ts:2943](https://github.com/eristoddle/veneer/blob/0389e4afce2718c345f93c7ecf099f3608032e30/packages/api/src/index.ts#L2943)

A quiet second line in the caption type (a site, a size).
