# Interface: WordDiffSegment

Defined in: [index.ts:1198](https://github.com/eristoddle/veneer/blob/99919109a52a5082e950b10cb201421faaf8e64b/packages/api/src/index.ts#L1198)

One piece of a `wordDiff` result. `equal` text is in both versions, `delete` text only in the
first, `insert` text only in the second.

## Extended by

- [`DiffSegment`](DiffSegment.md)

## Properties

### kind

> **kind**: `"equal"` \| `"insert"` \| `"delete"`

Defined in: [index.ts:1199](https://github.com/eristoddle/veneer/blob/99919109a52a5082e950b10cb201421faaf8e64b/packages/api/src/index.ts#L1199)

***

### text

> **text**: `string`

Defined in: [index.ts:1200](https://github.com/eristoddle/veneer/blob/99919109a52a5082e950b10cb201421faaf8e64b/packages/api/src/index.ts#L1200)
