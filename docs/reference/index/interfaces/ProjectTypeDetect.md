# Interface: ProjectTypeDetect

Defined in: [index.ts:3728](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L3728)

Rules for a type to suggest itself for an untyped folder (Epic 20). Either part matching is a match.

## Properties

### exists?

> `optional` **exists?**: `string`[]

Defined in: [index.ts:3730](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L3730)

Project-relative paths; any one present matches.

***

### names?

> `optional` **names?**: `object`

Defined in: [index.ts:3735](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L3735)

File names at the top of the project. `pattern` is `{{date:FORMAT}}` or a glob using only
`*`; `share` (default 0.6) of the markdown files must match, and at least 3 must exist.

#### pattern

> **pattern**: `string`

#### share?

> `optional` **share?**: `number`
