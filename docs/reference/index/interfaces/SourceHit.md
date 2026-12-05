# Interface: SourceHit

Defined in: [index.ts:6853](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L6853)

One note found by `api.sources.search`.

## Properties

### path

> **path**: `string`

Defined in: [index.ts:6855](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L6855)

Relative to the granted folder, with `/` separators.

***

### title

> **title**: `string`

Defined in: [index.ts:6857](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L6857)

The note's first heading, or its file name without the extension.

***

### line

> **line**: `number`

Defined in: [index.ts:6859](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L6859)

One-based line of the match; 1 when only the title matched.

***

### snippet

> **snippet**: `string`

Defined in: [index.ts:6861](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L6861)

The matching line shortened around the hit, as `api.vault.search` does.
