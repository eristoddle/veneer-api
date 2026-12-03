# Interface: ProjectCounts

Defined in: [index.ts:9039](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L9039)

The generic numbers every listed project shows (Epic 94): counted by main with the vault's walk
rules, never by a plugin.

## Example

```ts
const counts: ProjectCounts = { documents: 12, words: 30400, lastEdited: 1767225600000, capped: false }
```

## Properties

### documents

> **documents**: `number`

Defined in: [index.ts:9041](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L9041)

Markdown files.

***

### words

> **words**: `number`

Defined in: [index.ts:9042](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L9042)

***

### lastEdited

> **lastEdited**: `number` \| `null`

Defined in: [index.ts:9044](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L9044)

The newest file's modified time, ms since the epoch; null with no files.

***

### capped

> **capped**: `boolean`

Defined in: [index.ts:9046](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L9046)

True when the walk stopped at `PROJECT_COUNT_CAP`: show "20,000+".
