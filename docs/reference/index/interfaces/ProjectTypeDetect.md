# Interface: ProjectTypeDetect

Defined in: [index.ts:3529](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L3529)

Rules for a type to suggest itself for an untyped folder (Epic 20). Either part matching is a match.

## Properties

### exists?

> `optional` **exists?**: `string`[]

Defined in: [index.ts:3531](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L3531)

Project-relative paths; any one present matches.

***

### names?

> `optional` **names?**: `object`

Defined in: [index.ts:3536](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L3536)

File names at the top of the project. `pattern` is `{{date:FORMAT}}` or a glob using only
`*`; `share` (default 0.6) of the markdown files must match, and at least 3 must exist.

#### pattern

> **pattern**: `string`

#### share?

> `optional` **share?**: `number`
