# Interface: SavedAttachment

Defined in: [index.ts:5092](https://github.com/eristoddle/veneer/blob/fae606336595ace8ba206799b110d6d6a08e89d7/packages/api/src/index.ts#L5092)

What `api.vault.saveAttachment` resolves to: the pieces of `[label](link)` (Story 13.4).

## Properties

### link

> **link**: `string`

Defined in: [index.ts:5094](https://github.com/eristoddle/veneer/blob/fae606336595ace8ba206799b110d6d6a08e89d7/packages/api/src/index.ts#L5094)

Ready for `(...)`: relative to the document, wrapped in `<...>` when the path has a space.

***

### label

> **label**: `string`

Defined in: [index.ts:5096](https://github.com/eristoddle/veneer/blob/fae606336595ace8ba206799b110d6d6a08e89d7/packages/api/src/index.ts#L5096)

The saved file's name, escaped for `[...]`.
