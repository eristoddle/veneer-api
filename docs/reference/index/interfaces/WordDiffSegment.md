# Interface: WordDiffSegment

Defined in: [index.ts:1198](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L1198)

One piece of a `wordDiff` result. `equal` text is in both versions, `delete` text only in the
first, `insert` text only in the second.

## Extended by

- [`DiffSegment`](DiffSegment.md)

## Properties

### kind

> **kind**: `"equal"` \| `"insert"` \| `"delete"`

Defined in: [index.ts:1199](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L1199)

***

### text

> **text**: `string`

Defined in: [index.ts:1200](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L1200)
