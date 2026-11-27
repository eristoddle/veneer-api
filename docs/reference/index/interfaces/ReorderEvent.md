# Interface: ReorderEvent

Defined in: index.ts:2753

A row move asked for in a `reorderable` view. `beforeId` is the sibling the row now sits
before, or null for the end of its siblings; `parentId` is the parent row's ID, or null at the
top level. A row only moves among its siblings.

## Properties

### movedId

> **movedId**: `string`

Defined in: index.ts:2754

***

### beforeId

> **beforeId**: `string` \| `null`

Defined in: index.ts:2755

***

### parentId

> **parentId**: `string` \| `null`

Defined in: index.ts:2756
