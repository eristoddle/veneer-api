# Interface: SourceFolder

Defined in: index.ts:6760

A folder the writer granted a plugin. The plugin never sees its real path.

## Properties

### id

> **id**: `string`

Defined in: index.ts:6762

Opaque; pass it to the other `api.sources` calls.

***

### name

> **name**: `string`

Defined in: index.ts:6764

The folder's own name, e.g. `Notes vault`.

***

### markers

> **markers**: `string`[]

Defined in: index.ts:6769

The hidden folders directly inside it, such as `.obsidian` or `.git` (at most 10, sorted).
A plugin can tell an Obsidian vault by `.obsidian` without being able to list hidden folders.
