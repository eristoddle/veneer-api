# Interface: SourceFolder

Defined in: [index.ts:7000](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L7000)

A folder the writer granted a plugin. The plugin never sees its real path.

## Properties

### id

> **id**: `string`

Defined in: [index.ts:7002](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L7002)

Opaque; pass it to the other `api.sources` calls.

***

### name

> **name**: `string`

Defined in: [index.ts:7004](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L7004)

The folder's own name, e.g. `Notes vault`.

***

### markers

> **markers**: `string`[]

Defined in: [index.ts:7009](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L7009)

The hidden folders directly inside it, such as `.obsidian` or `.git` (at most 10, sorted).
A plugin can tell an Obsidian vault by `.obsidian` without being able to list hidden folders.
