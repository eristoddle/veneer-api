# Interface: GridPickOptions

Defined in: [index.ts:2107](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L2107)

Where and how `api.workspace.pickGrid` opens (Story 11.8).

## Properties

### anchor?

> `optional` **anchor?**: `object`

Defined in: [index.ts:2112](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L2112)

Window coordinates, in CSS pixels (such as an editor's caret position), the picker opens
beside. Without it the picker opens near the top centre of the page.

#### x

> **x**: `number`

#### y

> **y**: `number`

***

### rows?

> `optional` **rows?**: `number`

Defined in: [index.ts:2114](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L2114)

Cells the grid starts with, 1 to 10 each; the default is 6 by 6. It grows toward 10 by 10.

***

### cols?

> `optional` **cols?**: `number`

Defined in: [index.ts:2115](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L2115)
