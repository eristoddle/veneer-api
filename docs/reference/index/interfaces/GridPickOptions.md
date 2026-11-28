# Interface: GridPickOptions

Defined in: [index.ts:2005](https://github.com/eristoddle/veneer/blob/c6b7b8000559bd98d7da1a88cba5a9380b8b3a36/packages/api/src/index.ts#L2005)

Where and how `api.workspace.pickGrid` opens (Story 11.8).

## Properties

### anchor?

> `optional` **anchor?**: `object`

Defined in: [index.ts:2010](https://github.com/eristoddle/veneer/blob/c6b7b8000559bd98d7da1a88cba5a9380b8b3a36/packages/api/src/index.ts#L2010)

Window coordinates, in CSS pixels (such as an editor's caret position), the picker opens
beside. Without it the picker opens near the top centre of the page.

#### x

> **x**: `number`

#### y

> **y**: `number`

***

### rows?

> `optional` **rows?**: `number`

Defined in: [index.ts:2012](https://github.com/eristoddle/veneer/blob/c6b7b8000559bd98d7da1a88cba5a9380b8b3a36/packages/api/src/index.ts#L2012)

Cells the grid starts with, 1 to 10 each; the default is 6 by 6. It grows toward 10 by 10.

***

### cols?

> `optional` **cols?**: `number`

Defined in: [index.ts:2013](https://github.com/eristoddle/veneer/blob/c6b7b8000559bd98d7da1a88cba5a9380b8b3a36/packages/api/src/index.ts#L2013)
