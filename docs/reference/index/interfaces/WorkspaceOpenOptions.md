# Interface: WorkspaceOpenOptions

Defined in: [index.ts:266](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L266)

How `api.workspace.open` opens a document (Story 2.10).

## Properties

### select?

> `optional` **select?**: [`TextRange`](TextRange.md)

Defined in: [index.ts:268](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L268)

Select this range once the document shows (origin `find`), scrolled into view.

***

### newWindow?

> `optional` **newWindow?**: `boolean`

Defined in: [index.ts:274](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L274)

Open the document in a window of its own (the same as opening it from Finder into a new
window); when a window already shows it, that window comes forward instead. `select` is
ignored. Added in 0.47.0.
