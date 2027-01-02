# Interface: RecentCandidate

Defined in: [index.ts:9963](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L9963)

A recent folder that is not in the list yet, offered by `addFromRecent`. The id is only good
for `addRecent`, which is how a plugin names a folder without ever holding its path.

## Example

```ts
const candidate: RecentCandidate = { id: 'rc-1', name: 'Notes' }
```

## Properties

### id

> **id**: `string`

Defined in: [index.ts:9964](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L9964)

***

### name

> **name**: `string`

Defined in: [index.ts:9966](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L9966)

The folder's name.
