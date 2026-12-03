# Interface: ProjectTypeDetect

Defined in: [index.ts:3434](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L3434)

Rules for a type to suggest itself for an untyped folder (Epic 20). Either part matching is a match.

## Properties

### exists?

> `optional` **exists?**: `string`[]

Defined in: [index.ts:3436](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L3436)

Project-relative paths; any one present matches.

***

### names?

> `optional` **names?**: `object`

Defined in: [index.ts:3441](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L3441)

File names at the top of the project. `pattern` is `{{date:FORMAT}}` or a glob using only
`*`; `share` (default 0.6) of the markdown files must match, and at least 3 must exist.

#### pattern

> **pattern**: `string`

#### share?

> `optional` **share?**: `number`
