# Interface: ProjectSearchHit

Defined in: [index.ts:9446](https://github.com/eristoddle/veneer/blob/72125ecdcd9ac66e3bcfdd774a2a08feacd436f4/packages/api/src/index.ts#L9446)

One hit of `api.projects.search` (0.95.0): a line of a saved file in one listed project. `path`
is relative to that project's folder, with `/` separators. `excerpt` is the hit's line, cut
around the hit and stripped of leading whitespace; `marks` are the hit's offsets within it.

## Properties

### projectId

> **projectId**: `string`

Defined in: [index.ts:9447](https://github.com/eristoddle/veneer/blob/72125ecdcd9ac66e3bcfdd774a2a08feacd436f4/packages/api/src/index.ts#L9447)

***

### projectName

> **projectName**: `string`

Defined in: [index.ts:9448](https://github.com/eristoddle/veneer/blob/72125ecdcd9ac66e3bcfdd774a2a08feacd436f4/packages/api/src/index.ts#L9448)

***

### path

> **path**: `string`

Defined in: [index.ts:9449](https://github.com/eristoddle/veneer/blob/72125ecdcd9ac66e3bcfdd774a2a08feacd436f4/packages/api/src/index.ts#L9449)

***

### line

> **line**: `number`

Defined in: [index.ts:9451](https://github.com/eristoddle/veneer/blob/72125ecdcd9ac66e3bcfdd774a2a08feacd436f4/packages/api/src/index.ts#L9451)

One-based.

***

### excerpt

> **excerpt**: `string`

Defined in: [index.ts:9452](https://github.com/eristoddle/veneer/blob/72125ecdcd9ac66e3bcfdd774a2a08feacd436f4/packages/api/src/index.ts#L9452)

***

### marks

> **marks**: \[`number`, `number`\][]

Defined in: [index.ts:9453](https://github.com/eristoddle/veneer/blob/72125ecdcd9ac66e3bcfdd774a2a08feacd436f4/packages/api/src/index.ts#L9453)
