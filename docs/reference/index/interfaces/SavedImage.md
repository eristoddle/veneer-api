# Interface: SavedImage

Defined in: [index.ts:5178](https://github.com/eristoddle/veneer/blob/99919109a52a5082e950b10cb201421faaf8e64b/packages/api/src/index.ts#L5178)

What `api.vault.saveImage` resolves to: the pieces of `![alt](link)`.

## Properties

### link

> **link**: `string`

Defined in: [index.ts:5180](https://github.com/eristoddle/veneer/blob/99919109a52a5082e950b10cb201421faaf8e64b/packages/api/src/index.ts#L5180)

Relative to the document, `/` separators, percent-encoded: ready for `(...)`.

***

### alt

> **alt**: `string`

Defined in: [index.ts:5182](https://github.com/eristoddle/veneer/blob/99919109a52a5082e950b10cb201421faaf8e64b/packages/api/src/index.ts#L5182)

The file's stem, escaped for `[...]`.
