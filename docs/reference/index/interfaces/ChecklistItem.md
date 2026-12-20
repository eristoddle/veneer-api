# Interface: ChecklistItem

Defined in: [index.ts:3040](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L3040)

One tick box of a `checklist` field (0.107.0).

## Properties

### value

> **value**: `string`

Defined in: [index.ts:3042](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L3042)

What the field's value holds when this item is ticked. Unique within the field.

***

### label

> **label**: `string`

Defined in: [index.ts:3044](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L3044)

The text beside the tick box.

***

### group?

> `optional` **group?**: `string`

Defined in: [index.ts:3049](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L3049)

A heading to list this item under (a folder, a source). Items with no group come first, with
no heading; each group has its own tick box that ticks or unticks all of its items.

***

### detail?

> `optional` **detail?**: `string`

Defined in: [index.ts:3051](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L3051)

A quiet second line in the caption type (a site, a size).
