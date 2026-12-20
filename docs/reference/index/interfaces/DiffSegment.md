# Interface: DiffSegment

Defined in: [index.ts:3050](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L3050)

One piece of a `DiffView`: a `wordDiff` segment, with an optional `id` on the insert and
delete segments that make up one change. Neighbouring segments with the same `id` are one
change, so a replaced word (a delete then an insert) is accepted or rejected as one.

## Extends

- [`WordDiffSegment`](WordDiffSegment.md)

## Properties

### kind

> **kind**: `"equal"` \| `"insert"` \| `"delete"`

Defined in: [index.ts:1199](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L1199)

#### Inherited from

[`WordDiffSegment`](WordDiffSegment.md).[`kind`](WordDiffSegment.md#kind)

***

### text

> **text**: `string`

Defined in: [index.ts:1200](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L1200)

#### Inherited from

[`WordDiffSegment`](WordDiffSegment.md).[`text`](WordDiffSegment.md#text)

***

### id?

> `optional` **id?**: `string`

Defined in: [index.ts:3052](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L3052)

Names the change this segment belongs to; ignored on `equal` segments.
