# Interface: SourceFolder

Defined in: [index.ts:4344](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/index.ts#L4344)

A folder the writer granted a plugin. The plugin never sees its real path.

## Properties

### id

> **id**: `string`

Defined in: [index.ts:4346](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/index.ts#L4346)

Opaque; pass it to the other `api.sources` calls.

***

### name

> **name**: `string`

Defined in: [index.ts:4348](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/index.ts#L4348)

The folder's own name, e.g. `Notes vault`.

***

### markers

> **markers**: `string`[]

Defined in: [index.ts:4353](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/index.ts#L4353)

The hidden folders directly inside it, such as `.obsidian` or `.git` (at most 10, sorted).
A plugin can tell an Obsidian vault by `.obsidian` without being able to list hidden folders.
