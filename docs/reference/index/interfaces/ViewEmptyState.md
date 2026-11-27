# Interface: ViewEmptyState

Defined in: index.ts:2687

What a list or tree view shows besides rows (UX-DR10): `text` when it has no rows (say
"No documents yet."), and `action` as a button under the rows, shown whether or not there are
rows. Pressing it calls the surface's `onAction` handlers with its ID.

## Properties

### text

> **text**: `string`

Defined in: index.ts:2688

***

### action?

> `optional` **action?**: [`SurfaceAction`](SurfaceAction.md)

Defined in: index.ts:2689
