# Interface: SourceHit

Defined in: index.ts:6800

One note found by `api.sources.search`.

## Properties

### path

> **path**: `string`

Defined in: index.ts:6802

Relative to the granted folder, with `/` separators.

***

### title

> **title**: `string`

Defined in: index.ts:6804

The note's first heading, or its file name without the extension.

***

### line

> **line**: `number`

Defined in: index.ts:6806

One-based line of the match; 1 when only the title matched.

***

### snippet

> **snippet**: `string`

Defined in: index.ts:6808

The matching line shortened around the hit, as `api.vault.search` does.
