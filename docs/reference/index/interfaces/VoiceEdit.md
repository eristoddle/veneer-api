# Interface: VoiceEdit

Defined in: [index.ts:6869](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/index.ts#L6869)

One kept edit: what a model wrote in a voice, and what the writer left of it.

## Properties

### at

> **at**: `number`

Defined in: [index.ts:6871](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/index.ts#L6871)

When the edit was kept, milliseconds since the epoch.

***

### path

> **path**: `string`

Defined in: [index.ts:6873](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/index.ts#L6873)

The project-relative path of the page it was made on.

***

### source

> **source**: `string`

Defined in: [index.ts:6875](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/index.ts#L6875)

The tool ID, or `chat`, that made the model's text.

***

### before

> **before**: `string`

Defined in: [index.ts:6877](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/index.ts#L6877)

What the model wrote.

***

### after

> **after**: `string`

Defined in: [index.ts:6879](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/index.ts#L6879)

What the writer left; empty when the writer took the text out.
