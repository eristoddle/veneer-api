# Interface: ContextBlock

Defined in: [index.ts:6763](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L6763)

The text a provider adds to a call.

## Properties

### label

> **label**: `string`

Defined in: [index.ts:6765](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L6765)

One line, up to 40 characters: what the chip shows.

***

### text

> **text**: `string`

Defined in: [index.ts:6767](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L6767)

The text added as a system message; cut at 12,000 characters.

***

### detail?

> `optional` **detail?**: `string`

Defined in: [index.ts:6769](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L6769)

A tooltip line, such as where the text came from.

***

### key?

> `optional` **key?**: `string`

Defined in: [index.ts:6774](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L6774)

An ID for what the block carries, such as a voice's ID. The kernel keeps it with edits the
writer makes to text written under this block (the Voice plugin's Improve this voice).
