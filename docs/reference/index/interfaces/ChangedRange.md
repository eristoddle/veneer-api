# Interface: ChangedRange

Defined in: [index.ts:4476](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L4476)

One changed stretch of a document change: `from`..`to` is the replaced range in the text before
the change, `inserted` the length of what took its place. A change lists its stretches sorted
and apart, so a position maps through them in order (Epic 66, Story 66.2).

## Properties

### from

> **from**: `number`

Defined in: [index.ts:4477](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L4477)

***

### to

> **to**: `number`

Defined in: [index.ts:4478](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L4478)

***

### inserted

> **inserted**: `number`

Defined in: [index.ts:4479](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L4479)
