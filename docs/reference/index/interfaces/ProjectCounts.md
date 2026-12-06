# Interface: ProjectCounts

Defined in: [index.ts:9547](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/index.ts#L9547)

The generic numbers every listed project shows (Epic 94): counted by main with the vault's walk
rules, never by a plugin.

## Example

```ts
const counts: ProjectCounts = { documents: 12, words: 30400, lastEdited: 1767225600000, capped: false }
```

## Properties

### documents

> **documents**: `number`

Defined in: [index.ts:9549](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/index.ts#L9549)

Markdown files.

***

### words

> **words**: `number`

Defined in: [index.ts:9550](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/index.ts#L9550)

***

### lastEdited

> **lastEdited**: `number` \| `null`

Defined in: [index.ts:9552](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/index.ts#L9552)

The newest file's modified time, ms since the epoch; null with no files.

***

### capped

> **capped**: `boolean`

Defined in: [index.ts:9554](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/index.ts#L9554)

True when the walk stopped at `PROJECT_COUNT_CAP`: show "20,000+".
