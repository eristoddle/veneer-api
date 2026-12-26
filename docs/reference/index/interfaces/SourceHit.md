# Interface: SourceHit

Defined in: [index.ts:7515](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L7515)

One note found by `api.sources.search`.

## Properties

### path

> **path**: `string`

Defined in: [index.ts:7517](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L7517)

Relative to the granted folder, with `/` separators.

***

### title

> **title**: `string`

Defined in: [index.ts:7519](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L7519)

The note's first heading, or its file name without the extension.

***

### line

> **line**: `number`

Defined in: [index.ts:7521](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L7521)

One-based line of the match; 1 when only the title matched.

***

### snippet

> **snippet**: `string`

Defined in: [index.ts:7523](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L7523)

The matching line shortened around the hit, as `api.vault.search` does.
