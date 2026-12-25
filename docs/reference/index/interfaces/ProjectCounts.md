# Interface: ProjectCounts

Defined in: [index.ts:9939](https://github.com/eristoddle/veneer/blob/eda187db598e1daebce509a56621e66c8fdb0ff3/packages/api/src/index.ts#L9939)

The generic numbers every listed project shows (Epic 94): counted by main with the vault's walk
rules, never by a plugin.

## Example

```ts
const counts: ProjectCounts = { documents: 12, words: 30400, lastEdited: 1767225600000, capped: false }
```

## Properties

### documents

> **documents**: `number`

Defined in: [index.ts:9941](https://github.com/eristoddle/veneer/blob/eda187db598e1daebce509a56621e66c8fdb0ff3/packages/api/src/index.ts#L9941)

Markdown files.

***

### words

> **words**: `number`

Defined in: [index.ts:9942](https://github.com/eristoddle/veneer/blob/eda187db598e1daebce509a56621e66c8fdb0ff3/packages/api/src/index.ts#L9942)

***

### lastEdited

> **lastEdited**: `number` \| `null`

Defined in: [index.ts:9944](https://github.com/eristoddle/veneer/blob/eda187db598e1daebce509a56621e66c8fdb0ff3/packages/api/src/index.ts#L9944)

The newest file's modified time, ms since the epoch; null with no files.

***

### capped

> **capped**: `boolean`

Defined in: [index.ts:9946](https://github.com/eristoddle/veneer/blob/eda187db598e1daebce509a56621e66c8fdb0ff3/packages/api/src/index.ts#L9946)

True when the walk stopped at `PROJECT_COUNT_CAP`: show "20,000+".
