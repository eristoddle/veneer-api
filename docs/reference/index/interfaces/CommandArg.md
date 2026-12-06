# Interface: CommandArg

Defined in: [index.ts:2111](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L2111)

One named input of a command (`CommandContribution.args`, 0.100.0).

## Properties

### type

> **type**: `"string"` \| `"number"` \| `"boolean"`

Defined in: [index.ts:2112](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L2112)

***

### description?

> `optional` **description?**: `string`

Defined in: [index.ts:2114](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L2114)

One line for the chat, up to 200 characters.

***

### required?

> `optional` **required?**: `boolean`

Defined in: [index.ts:2116](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L2116)

True when the command cannot run without it.

***

### enum?

> `optional` **enum?**: `string`[]

Defined in: [index.ts:2118](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L2118)

The only values allowed (1 to 20 strings), for a `string` input.
