# Interface: ProjectCounts

Defined in: [index.ts:9922](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L9922)

The generic numbers every listed project shows (Epic 94): counted by main with the vault's walk
rules, never by a plugin.

## Example

```ts
const counts: ProjectCounts = { documents: 12, words: 30400, lastEdited: 1767225600000, capped: false }
```

## Properties

### documents

> **documents**: `number`

Defined in: [index.ts:9924](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L9924)

Markdown files.

***

### words

> **words**: `number`

Defined in: [index.ts:9925](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L9925)

***

### lastEdited

> **lastEdited**: `number` \| `null`

Defined in: [index.ts:9927](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L9927)

The newest file's modified time, ms since the epoch; null with no files.

***

### capped

> **capped**: `boolean`

Defined in: [index.ts:9929](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L9929)

True when the walk stopped at `PROJECT_COUNT_CAP`: show "20,000+".
