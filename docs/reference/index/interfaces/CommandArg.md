# Interface: CommandArg

Defined in: [index.ts:2219](https://github.com/eristoddle/veneer/blob/eda187db598e1daebce509a56621e66c8fdb0ff3/packages/api/src/index.ts#L2219)

One named input of a command (`CommandContribution.args`, 0.100.0).

## Properties

### type

> **type**: `"string"` \| `"number"` \| `"boolean"`

Defined in: [index.ts:2220](https://github.com/eristoddle/veneer/blob/eda187db598e1daebce509a56621e66c8fdb0ff3/packages/api/src/index.ts#L2220)

***

### description?

> `optional` **description?**: `string`

Defined in: [index.ts:2222](https://github.com/eristoddle/veneer/blob/eda187db598e1daebce509a56621e66c8fdb0ff3/packages/api/src/index.ts#L2222)

One line for the chat, up to 200 characters.

***

### required?

> `optional` **required?**: `boolean`

Defined in: [index.ts:2224](https://github.com/eristoddle/veneer/blob/eda187db598e1daebce509a56621e66c8fdb0ff3/packages/api/src/index.ts#L2224)

True when the command cannot run without it.

***

### enum?

> `optional` **enum?**: `string`[]

Defined in: [index.ts:2226](https://github.com/eristoddle/veneer/blob/eda187db598e1daebce509a56621e66c8fdb0ff3/packages/api/src/index.ts#L2226)

The only values allowed (1 to 20 strings), for a `string` input.
