# Interface: SourceFolder

Defined in: [index.ts:6882](https://github.com/eristoddle/veneer/blob/fae606336595ace8ba206799b110d6d6a08e89d7/packages/api/src/index.ts#L6882)

A folder the writer granted a plugin. The plugin never sees its real path.

## Properties

### id

> **id**: `string`

Defined in: [index.ts:6884](https://github.com/eristoddle/veneer/blob/fae606336595ace8ba206799b110d6d6a08e89d7/packages/api/src/index.ts#L6884)

Opaque; pass it to the other `api.sources` calls.

***

### name

> **name**: `string`

Defined in: [index.ts:6886](https://github.com/eristoddle/veneer/blob/fae606336595ace8ba206799b110d6d6a08e89d7/packages/api/src/index.ts#L6886)

The folder's own name, e.g. `Notes vault`.

***

### markers

> **markers**: `string`[]

Defined in: [index.ts:6891](https://github.com/eristoddle/veneer/blob/fae606336595ace8ba206799b110d6d6a08e89d7/packages/api/src/index.ts#L6891)

The hidden folders directly inside it, such as `.obsidian` or `.git` (at most 10, sorted).
A plugin can tell an Obsidian vault by `.obsidian` without being able to list hidden folders.
