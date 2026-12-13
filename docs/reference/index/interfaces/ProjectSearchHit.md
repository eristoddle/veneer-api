# Interface: ProjectSearchHit

Defined in: [index.ts:9650](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/index.ts#L9650)

One hit of `api.projects.search` (0.95.0): a line of a saved file in one listed project. `path`
is relative to that project's folder, with `/` separators. `excerpt` is the hit's line, cut
around the hit and stripped of leading whitespace; `marks` are the hit's offsets within it.

## Properties

### projectId

> **projectId**: `string`

Defined in: [index.ts:9651](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/index.ts#L9651)

***

### projectName

> **projectName**: `string`

Defined in: [index.ts:9652](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/index.ts#L9652)

***

### path

> **path**: `string`

Defined in: [index.ts:9653](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/index.ts#L9653)

***

### line

> **line**: `number`

Defined in: [index.ts:9655](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/index.ts#L9655)

One-based.

***

### excerpt

> **excerpt**: `string`

Defined in: [index.ts:9656](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/index.ts#L9656)

***

### marks

> **marks**: \[`number`, `number`\][]

Defined in: [index.ts:9657](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/index.ts#L9657)
