# Interface: ProjectTypeDetect

Defined in: [index.ts:3413](https://github.com/eristoddle/veneer/blob/0e7624310b80156da0b3398190bb60529718f2e1/packages/api/src/index.ts#L3413)

Rules for a type to suggest itself for an untyped folder (Epic 20). Either part matching is a match.

## Properties

### exists?

> `optional` **exists?**: `string`[]

Defined in: [index.ts:3415](https://github.com/eristoddle/veneer/blob/0e7624310b80156da0b3398190bb60529718f2e1/packages/api/src/index.ts#L3415)

Project-relative paths; any one present matches.

***

### names?

> `optional` **names?**: `object`

Defined in: [index.ts:3420](https://github.com/eristoddle/veneer/blob/0e7624310b80156da0b3398190bb60529718f2e1/packages/api/src/index.ts#L3420)

File names at the top of the project. `pattern` is `{{date:FORMAT}}` or a glob using only
`*`; `share` (default 0.6) of the markdown files must match, and at least 3 must exist.

#### pattern

> **pattern**: `string`

#### share?

> `optional` **share?**: `number`
