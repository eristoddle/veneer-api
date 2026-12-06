# Interface: SavedImage

Defined in: [index.ts:5165](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L5165)

What `api.vault.saveImage` resolves to: the pieces of `![alt](link)`.

## Properties

### link

> **link**: `string`

Defined in: [index.ts:5167](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L5167)

Relative to the document, `/` separators, percent-encoded: ready for `(...)`.

***

### alt

> **alt**: `string`

Defined in: [index.ts:5169](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L5169)

The file's stem, escaped for `[...]`.
