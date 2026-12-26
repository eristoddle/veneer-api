# Interface: SourceFolder

Defined in: [index.ts:7452](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L7452)

A folder the writer granted a plugin. The plugin never sees its real path.

## Properties

### id

> **id**: `string`

Defined in: [index.ts:7454](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L7454)

Opaque; pass it to the other `api.sources` calls.

***

### name

> **name**: `string`

Defined in: [index.ts:7456](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L7456)

The folder's own name, e.g. `Notes vault`.

***

### markers

> **markers**: `string`[]

Defined in: [index.ts:7461](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L7461)

The hidden folders directly inside it, such as `.obsidian` or `.git` (at most 10, sorted).
A plugin can tell an Obsidian vault by `.obsidian` without being able to list hidden folders.

***

### scope

> **scope**: `"project"` \| `"user"`

Defined in: [index.ts:7466](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L7466)

`user` for a folder every project sees, `project` for one the open project lists in its own
`.veneer/sources.json`. Added in 0.108.0.

***

### allowed

> **allowed**: `boolean`

Defined in: [index.ts:7472](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L7472)

False for a project folder this Mac has not allowed yet; `list`, `stat`, `read`, and `search`
reject `sources/not-allowed` on it until the writer allows it. Always true for `user`.
Added in 0.108.0.

***

### missing?

> `optional` **missing?**: `boolean`

Defined in: [index.ts:7474](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L7474)

True for a project folder that is not on this Mac (moved or renamed). Added in 0.108.0.
