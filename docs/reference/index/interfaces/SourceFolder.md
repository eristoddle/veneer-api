# Interface: SourceFolder

Defined in: [index.ts:7298](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L7298)

A folder the writer granted a plugin. The plugin never sees its real path.

## Properties

### id

> **id**: `string`

Defined in: [index.ts:7300](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L7300)

Opaque; pass it to the other `api.sources` calls.

***

### name

> **name**: `string`

Defined in: [index.ts:7302](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L7302)

The folder's own name, e.g. `Notes vault`.

***

### markers

> **markers**: `string`[]

Defined in: [index.ts:7307](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L7307)

The hidden folders directly inside it, such as `.obsidian` or `.git` (at most 10, sorted).
A plugin can tell an Obsidian vault by `.obsidian` without being able to list hidden folders.

***

### scope

> **scope**: `"project"` \| `"user"`

Defined in: [index.ts:7312](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L7312)

`user` for a folder every project sees, `project` for one the open project lists in its own
`.veneer/sources.json`. Added in 0.108.0.

***

### allowed

> **allowed**: `boolean`

Defined in: [index.ts:7318](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L7318)

False for a project folder this Mac has not allowed yet; `list`, `stat`, `read`, and `search`
reject `sources/not-allowed` on it until the writer allows it. Always true for `user`.
Added in 0.108.0.

***

### missing?

> `optional` **missing?**: `boolean`

Defined in: [index.ts:7320](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L7320)

True for a project folder that is not on this Mac (moved or renamed). Added in 0.108.0.
