# Interface: ChangedRange

Defined in: [index.ts:4346](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L4346)

One changed stretch of a document change: `from`..`to` is the replaced range in the text before
the change, `inserted` the length of what took its place. A change lists its stretches sorted
and apart, so a position maps through them in order (Epic 66, Story 66.2).

## Properties

### from

> **from**: `number`

Defined in: [index.ts:4347](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L4347)

***

### to

> **to**: `number`

Defined in: [index.ts:4348](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L4348)

***

### inserted

> **inserted**: `number`

Defined in: [index.ts:4349](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L4349)
