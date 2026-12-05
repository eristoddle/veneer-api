# Interface: ProjectCounts

Defined in: [index.ts:9230](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L9230)

The generic numbers every listed project shows (Epic 94): counted by main with the vault's walk
rules, never by a plugin.

## Example

```ts
const counts: ProjectCounts = { documents: 12, words: 30400, lastEdited: 1767225600000, capped: false }
```

## Properties

### documents

> **documents**: `number`

Defined in: [index.ts:9232](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L9232)

Markdown files.

***

### words

> **words**: `number`

Defined in: [index.ts:9233](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L9233)

***

### lastEdited

> **lastEdited**: `number` \| `null`

Defined in: [index.ts:9235](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L9235)

The newest file's modified time, ms since the epoch; null with no files.

***

### capped

> **capped**: `boolean`

Defined in: [index.ts:9237](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L9237)

True when the walk stopped at `PROJECT_COUNT_CAP`: show "20,000+".
