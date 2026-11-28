# Interface: RecentCandidate

Defined in: [index.ts:8908](https://github.com/eristoddle/veneer/blob/058f75cca8ca9435ba2615f5a23659d965a67a2b/packages/api/src/index.ts#L8908)

A recent folder that is not in the list yet, offered by `addFromRecent`. The id is only good
for `addRecent`, which is how a plugin names a folder without ever holding its path.

## Example

```ts
const candidate: RecentCandidate = { id: 'rc-1', name: 'Notes' }
```

## Properties

### id

> **id**: `string`

Defined in: [index.ts:8909](https://github.com/eristoddle/veneer/blob/058f75cca8ca9435ba2615f5a23659d965a67a2b/packages/api/src/index.ts#L8909)

***

### name

> **name**: `string`

Defined in: [index.ts:8911](https://github.com/eristoddle/veneer/blob/058f75cca8ca9435ba2615f5a23659d965a67a2b/packages/api/src/index.ts#L8911)

The folder's name.
