# Interface: ChangedRange

Defined in: [index.ts:4675](https://github.com/eristoddle/veneer/blob/eda187db598e1daebce509a56621e66c8fdb0ff3/packages/api/src/index.ts#L4675)

One changed stretch of a document change: `from`..`to` is the replaced range in the text before
the change, `inserted` the length of what took its place. A change lists its stretches sorted
and apart, so a position maps through them in order (Epic 66, Story 66.2).

## Properties

### from

> **from**: `number`

Defined in: [index.ts:4676](https://github.com/eristoddle/veneer/blob/eda187db598e1daebce509a56621e66c8fdb0ff3/packages/api/src/index.ts#L4676)

***

### to

> **to**: `number`

Defined in: [index.ts:4677](https://github.com/eristoddle/veneer/blob/eda187db598e1daebce509a56621e66c8fdb0ff3/packages/api/src/index.ts#L4677)

***

### inserted

> **inserted**: `number`

Defined in: [index.ts:4678](https://github.com/eristoddle/veneer/blob/eda187db598e1daebce509a56621e66c8fdb0ff3/packages/api/src/index.ts#L4678)
