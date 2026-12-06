# Interface: ContextBlock

Defined in: [index.ts:6776](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/index.ts#L6776)

The text a provider adds to a call.

## Properties

### label

> **label**: `string`

Defined in: [index.ts:6778](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/index.ts#L6778)

One line, up to 40 characters: what the chip shows.

***

### text

> **text**: `string`

Defined in: [index.ts:6780](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/index.ts#L6780)

The text added as a system message; cut at 12,000 characters.

***

### detail?

> `optional` **detail?**: `string`

Defined in: [index.ts:6782](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/index.ts#L6782)

A tooltip line, such as where the text came from.

***

### key?

> `optional` **key?**: `string`

Defined in: [index.ts:6787](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/index.ts#L6787)

An ID for what the block carries, such as a voice's ID. The kernel keeps it with edits the
writer makes to text written under this block (the Voice plugin's Improve this voice).
