# Interface: ContextBlock

Defined in: [index.ts:6666](https://github.com/eristoddle/veneer/blob/fae606336595ace8ba206799b110d6d6a08e89d7/packages/api/src/index.ts#L6666)

The text a provider adds to a call.

## Properties

### label

> **label**: `string`

Defined in: [index.ts:6668](https://github.com/eristoddle/veneer/blob/fae606336595ace8ba206799b110d6d6a08e89d7/packages/api/src/index.ts#L6668)

One line, up to 40 characters: what the chip shows.

***

### text

> **text**: `string`

Defined in: [index.ts:6670](https://github.com/eristoddle/veneer/blob/fae606336595ace8ba206799b110d6d6a08e89d7/packages/api/src/index.ts#L6670)

The text added as a system message; cut at 12,000 characters.

***

### detail?

> `optional` **detail?**: `string`

Defined in: [index.ts:6672](https://github.com/eristoddle/veneer/blob/fae606336595ace8ba206799b110d6d6a08e89d7/packages/api/src/index.ts#L6672)

A tooltip line, such as where the text came from.

***

### key?

> `optional` **key?**: `string`

Defined in: [index.ts:6677](https://github.com/eristoddle/veneer/blob/fae606336595ace8ba206799b110d6d6a08e89d7/packages/api/src/index.ts#L6677)

An ID for what the block carries, such as a voice's ID. The kernel keeps it with edits the
writer makes to text written under this block (the Voice plugin's Improve this voice).
