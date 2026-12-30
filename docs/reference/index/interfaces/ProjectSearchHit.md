# Interface: ProjectSearchHit

Defined in: [index.ts:10135](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L10135)

One hit of `api.projects.search` (0.95.0): a line of a saved file in one listed project. `path`
is relative to that project's folder, with `/` separators. `excerpt` is the hit's line, cut
around the hit and stripped of leading whitespace; `marks` are the hit's offsets within it.

## Properties

### projectId

> **projectId**: `string`

Defined in: [index.ts:10136](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L10136)

***

### projectName

> **projectName**: `string`

Defined in: [index.ts:10137](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L10137)

***

### path

> **path**: `string`

Defined in: [index.ts:10138](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L10138)

***

### line

> **line**: `number`

Defined in: [index.ts:10140](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L10140)

One-based.

***

### excerpt

> **excerpt**: `string`

Defined in: [index.ts:10141](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L10141)

***

### marks

> **marks**: \[`number`, `number`\][]

Defined in: [index.ts:10142](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L10142)
