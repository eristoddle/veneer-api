# Interface: ChangedRange

Defined in: index.ts:4296

One changed stretch of a document change: `from`..`to` is the replaced range in the text before
the change, `inserted` the length of what took its place. A change lists its stretches sorted
and apart, so a position maps through them in order (Epic 66, Story 66.2).

## Properties

### from

> **from**: `number`

Defined in: index.ts:4297

***

### to

> **to**: `number`

Defined in: index.ts:4298

***

### inserted

> **inserted**: `number`

Defined in: index.ts:4299
