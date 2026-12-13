# Interface: SavedAttachment

Defined in: [index.ts:5313](https://github.com/eristoddle/veneer/blob/0389e4afce2718c345f93c7ecf099f3608032e30/packages/api/src/index.ts#L5313)

What `api.vault.saveAttachment` resolves to: the pieces of `[label](link)` (Story 13.4).

## Properties

### link

> **link**: `string`

Defined in: [index.ts:5315](https://github.com/eristoddle/veneer/blob/0389e4afce2718c345f93c7ecf099f3608032e30/packages/api/src/index.ts#L5315)

Ready for `(...)`: relative to the document, wrapped in `<...>` when the path has a space.

***

### label

> **label**: `string`

Defined in: [index.ts:5317](https://github.com/eristoddle/veneer/blob/0389e4afce2718c345f93c7ecf099f3608032e30/packages/api/src/index.ts#L5317)

The saved file's name, escaped for `[...]`.
