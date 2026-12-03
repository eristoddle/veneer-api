# Interface: SourceHit

Defined in: [index.ts:6829](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L6829)

One note found by `api.sources.search`.

## Properties

### path

> **path**: `string`

Defined in: [index.ts:6831](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L6831)

Relative to the granted folder, with `/` separators.

***

### title

> **title**: `string`

Defined in: [index.ts:6833](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L6833)

The note's first heading, or its file name without the extension.

***

### line

> **line**: `number`

Defined in: [index.ts:6835](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L6835)

One-based line of the match; 1 when only the title matched.

***

### snippet

> **snippet**: `string`

Defined in: [index.ts:6837](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L6837)

The matching line shortened around the hit, as `api.vault.search` does.
