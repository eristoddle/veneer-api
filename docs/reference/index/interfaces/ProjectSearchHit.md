# Interface: ProjectSearchHit

Defined in: [index.ts:9659](https://github.com/eristoddle/veneer/blob/997044c685bce8033e538c88a9c21d3a5c360643/packages/api/src/index.ts#L9659)

One hit of `api.projects.search` (0.95.0): a line of a saved file in one listed project. `path`
is relative to that project's folder, with `/` separators. `excerpt` is the hit's line, cut
around the hit and stripped of leading whitespace; `marks` are the hit's offsets within it.

## Properties

### projectId

> **projectId**: `string`

Defined in: [index.ts:9660](https://github.com/eristoddle/veneer/blob/997044c685bce8033e538c88a9c21d3a5c360643/packages/api/src/index.ts#L9660)

***

### projectName

> **projectName**: `string`

Defined in: [index.ts:9661](https://github.com/eristoddle/veneer/blob/997044c685bce8033e538c88a9c21d3a5c360643/packages/api/src/index.ts#L9661)

***

### path

> **path**: `string`

Defined in: [index.ts:9662](https://github.com/eristoddle/veneer/blob/997044c685bce8033e538c88a9c21d3a5c360643/packages/api/src/index.ts#L9662)

***

### line

> **line**: `number`

Defined in: [index.ts:9664](https://github.com/eristoddle/veneer/blob/997044c685bce8033e538c88a9c21d3a5c360643/packages/api/src/index.ts#L9664)

One-based.

***

### excerpt

> **excerpt**: `string`

Defined in: [index.ts:9665](https://github.com/eristoddle/veneer/blob/997044c685bce8033e538c88a9c21d3a5c360643/packages/api/src/index.ts#L9665)

***

### marks

> **marks**: \[`number`, `number`\][]

Defined in: [index.ts:9666](https://github.com/eristoddle/veneer/blob/997044c685bce8033e538c88a9c21d3a5c360643/packages/api/src/index.ts#L9666)
