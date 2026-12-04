# Interface: SourceHit

Defined in: [index.ts:6830](https://github.com/eristoddle/veneer/blob/5c42338ee75b8d7cedccc6e8a2ed9f138e18252a/packages/api/src/index.ts#L6830)

One note found by `api.sources.search`.

## Properties

### path

> **path**: `string`

Defined in: [index.ts:6832](https://github.com/eristoddle/veneer/blob/5c42338ee75b8d7cedccc6e8a2ed9f138e18252a/packages/api/src/index.ts#L6832)

Relative to the granted folder, with `/` separators.

***

### title

> **title**: `string`

Defined in: [index.ts:6834](https://github.com/eristoddle/veneer/blob/5c42338ee75b8d7cedccc6e8a2ed9f138e18252a/packages/api/src/index.ts#L6834)

The note's first heading, or its file name without the extension.

***

### line

> **line**: `number`

Defined in: [index.ts:6836](https://github.com/eristoddle/veneer/blob/5c42338ee75b8d7cedccc6e8a2ed9f138e18252a/packages/api/src/index.ts#L6836)

One-based line of the match; 1 when only the title matched.

***

### snippet

> **snippet**: `string`

Defined in: [index.ts:6838](https://github.com/eristoddle/veneer/blob/5c42338ee75b8d7cedccc6e8a2ed9f138e18252a/packages/api/src/index.ts#L6838)

The matching line shortened around the hit, as `api.vault.search` does.
