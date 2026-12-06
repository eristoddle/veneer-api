# Interface: ContextBlock

Defined in: [index.ts:6750](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L6750)

The text a provider adds to a call.

## Properties

### label

> **label**: `string`

Defined in: [index.ts:6752](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L6752)

One line, up to 40 characters: what the chip shows.

***

### text

> **text**: `string`

Defined in: [index.ts:6754](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L6754)

The text added as a system message; cut at 12,000 characters.

***

### detail?

> `optional` **detail?**: `string`

Defined in: [index.ts:6756](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L6756)

A tooltip line, such as where the text came from.

***

### key?

> `optional` **key?**: `string`

Defined in: [index.ts:6761](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L6761)

An ID for what the block carries, such as a voice's ID. The kernel keeps it with edits the
writer makes to text written under this block (the Voice plugin's Improve this voice).
