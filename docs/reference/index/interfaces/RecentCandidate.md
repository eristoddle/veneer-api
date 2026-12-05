# Interface: RecentCandidate

Defined in: [index.ts:9251](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L9251)

A recent folder that is not in the list yet, offered by `addFromRecent`. The id is only good
for `addRecent`, which is how a plugin names a folder without ever holding its path.

## Example

```ts
const candidate: RecentCandidate = { id: 'rc-1', name: 'Notes' }
```

## Properties

### id

> **id**: `string`

Defined in: [index.ts:9252](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L9252)

***

### name

> **name**: `string`

Defined in: [index.ts:9254](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L9254)

The folder's name.
