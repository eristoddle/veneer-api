# Interface: RecentCandidate

Defined in: [index.ts:9802](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L9802)

A recent folder that is not in the list yet, offered by `addFromRecent`. The id is only good
for `addRecent`, which is how a plugin names a folder without ever holding its path.

## Example

```ts
const candidate: RecentCandidate = { id: 'rc-1', name: 'Notes' }
```

## Properties

### id

> **id**: `string`

Defined in: [index.ts:9803](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L9803)

***

### name

> **name**: `string`

Defined in: [index.ts:9805](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L9805)

The folder's name.
