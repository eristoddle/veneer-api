# Interface: ContextBlock

Defined in: [index.ts:7175](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L7175)

The text a provider adds to a call.

## Properties

### label

> **label**: `string`

Defined in: [index.ts:7177](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L7177)

One line, up to 40 characters: what the chip shows.

***

### text

> **text**: `string`

Defined in: [index.ts:7179](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L7179)

The text added as a system message; cut at 12,000 characters.

***

### detail?

> `optional` **detail?**: `string`

Defined in: [index.ts:7181](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L7181)

A tooltip line, such as where the text came from.

***

### key?

> `optional` **key?**: `string`

Defined in: [index.ts:7186](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L7186)

An ID for what the block carries, such as a voice's ID. The kernel keeps it with edits the
writer makes to text written under this block (the Voice plugin's Improve this voice).
