# Interface: CommandArg

Defined in: [index.ts:2326](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L2326)

One named input of a command (`CommandContribution.args`, 0.100.0).

## Properties

### type

> **type**: `"string"` \| `"number"` \| `"boolean"`

Defined in: [index.ts:2327](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L2327)

***

### description?

> `optional` **description?**: `string`

Defined in: [index.ts:2329](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L2329)

One line for the chat, up to 200 characters.

***

### required?

> `optional` **required?**: `boolean`

Defined in: [index.ts:2331](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L2331)

True when the command cannot run without it.

***

### enum?

> `optional` **enum?**: `string`[]

Defined in: [index.ts:2333](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L2333)

The only values allowed (1 to 20 strings), for a `string` input.
