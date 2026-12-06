# Interface: ProjectSearchHit

Defined in: [index.ts:9492](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L9492)

One hit of `api.projects.search` (0.95.0): a line of a saved file in one listed project. `path`
is relative to that project's folder, with `/` separators. `excerpt` is the hit's line, cut
around the hit and stripped of leading whitespace; `marks` are the hit's offsets within it.

## Properties

### projectId

> **projectId**: `string`

Defined in: [index.ts:9493](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L9493)

***

### projectName

> **projectName**: `string`

Defined in: [index.ts:9494](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L9494)

***

### path

> **path**: `string`

Defined in: [index.ts:9495](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L9495)

***

### line

> **line**: `number`

Defined in: [index.ts:9497](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L9497)

One-based.

***

### excerpt

> **excerpt**: `string`

Defined in: [index.ts:9498](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L9498)

***

### marks

> **marks**: \[`number`, `number`\][]

Defined in: [index.ts:9499](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L9499)
