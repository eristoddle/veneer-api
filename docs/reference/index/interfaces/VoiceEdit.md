# Interface: VoiceEdit

Defined in: [index.ts:7269](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L7269)

One kept edit: what a model wrote in a voice, and what the writer left of it.

## Properties

### at

> **at**: `number`

Defined in: [index.ts:7271](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L7271)

When the edit was kept, milliseconds since the epoch.

***

### path

> **path**: `string`

Defined in: [index.ts:7273](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L7273)

The project-relative path of the page it was made on.

***

### source

> **source**: `string`

Defined in: [index.ts:7275](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L7275)

The tool ID, or `chat`, that made the model's text.

***

### before

> **before**: `string`

Defined in: [index.ts:7277](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L7277)

What the model wrote.

***

### after

> **after**: `string`

Defined in: [index.ts:7279](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L7279)

What the writer left; empty when the writer took the text out.
