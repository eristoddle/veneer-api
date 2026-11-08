# Interface: ReorderEvent

Defined in: [index.ts:1916](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/index.ts#L1916)

A row move asked for in a `reorderable` view. `beforeId` is the sibling the row now sits
before, or null for the end of its siblings; `parentId` is the parent row's ID, or null at the
top level. A row only moves among its siblings.

## Properties

### movedId

> **movedId**: `string`

Defined in: [index.ts:1917](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/index.ts#L1917)

***

### beforeId

> **beforeId**: `string` \| `null`

Defined in: [index.ts:1918](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/index.ts#L1918)

***

### parentId

> **parentId**: `string` \| `null`

Defined in: [index.ts:1919](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/index.ts#L1919)
