# Interface: VaultEntry

Defined in: [index.ts:187](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L187)

One entry of `api.vault.list` (FR-10, AD-14). `path` is the API path (project-relative with `/`,
or absolute for a loose file); `name` is the base name with its extension (`b.md`, `notes`).
`file` is a markdown document; `image` is a PNG, JPEG, GIF, WebP, or SVG (Story 2.8).

## Properties

### path

> **path**: `string`

Defined in: [index.ts:188](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L188)

***

### name

> **name**: `string`

Defined in: [index.ts:189](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L189)

***

### kind

> **kind**: `"file"` \| `"folder"` \| `"image"`

Defined in: [index.ts:194](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L194)

`image` also covers `.docx` files (since 0.58.0) and, with `VaultListOptions` (0.76.0), any
other listed kind that is not a document: listed so it can be renamed and moved.
