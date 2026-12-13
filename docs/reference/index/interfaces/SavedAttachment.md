# Interface: SavedAttachment

Defined in: [index.ts:5249](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/index.ts#L5249)

What `api.vault.saveAttachment` resolves to: the pieces of `[label](link)` (Story 13.4).

## Properties

### link

> **link**: `string`

Defined in: [index.ts:5251](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/index.ts#L5251)

Ready for `(...)`: relative to the document, wrapped in `<...>` when the path has a space.

***

### label

> **label**: `string`

Defined in: [index.ts:5253](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/index.ts#L5253)

The saved file's name, escaped for `[...]`.
