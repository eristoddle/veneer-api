# Interface: ViewEmptyState

Defined in: [index.ts:2708](https://github.com/eristoddle/veneer/blob/5c42338ee75b8d7cedccc6e8a2ed9f138e18252a/packages/api/src/index.ts#L2708)

What a list or tree view shows besides rows (UX-DR10): `text` when it has no rows (say
"No documents yet."), and `action` as a button under the rows, shown whether or not there are
rows. Pressing it calls the surface's `onAction` handlers with its ID.

## Properties

### text

> **text**: `string`

Defined in: [index.ts:2709](https://github.com/eristoddle/veneer/blob/5c42338ee75b8d7cedccc6e8a2ed9f138e18252a/packages/api/src/index.ts#L2709)

***

### action?

> `optional` **action?**: [`SurfaceAction`](SurfaceAction.md)

Defined in: [index.ts:2710](https://github.com/eristoddle/veneer/blob/5c42338ee75b8d7cedccc6e8a2ed9f138e18252a/packages/api/src/index.ts#L2710)
