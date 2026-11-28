# Interface: SourceFolder

Defined in: [index.ts:6770](https://github.com/eristoddle/veneer/blob/00df7b93cc88969976d9df948b66c3d29861c289/packages/api/src/index.ts#L6770)

A folder the writer granted a plugin. The plugin never sees its real path.

## Properties

### id

> **id**: `string`

Defined in: [index.ts:6772](https://github.com/eristoddle/veneer/blob/00df7b93cc88969976d9df948b66c3d29861c289/packages/api/src/index.ts#L6772)

Opaque; pass it to the other `api.sources` calls.

***

### name

> **name**: `string`

Defined in: [index.ts:6774](https://github.com/eristoddle/veneer/blob/00df7b93cc88969976d9df948b66c3d29861c289/packages/api/src/index.ts#L6774)

The folder's own name, e.g. `Notes vault`.

***

### markers

> **markers**: `string`[]

Defined in: [index.ts:6779](https://github.com/eristoddle/veneer/blob/00df7b93cc88969976d9df948b66c3d29861c289/packages/api/src/index.ts#L6779)

The hidden folders directly inside it, such as `.obsidian` or `.git` (at most 10, sorted).
A plugin can tell an Obsidian vault by `.obsidian` without being able to list hidden folders.
