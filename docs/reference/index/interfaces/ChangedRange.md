# Interface: ChangedRange

Defined in: [index.ts:4242](https://github.com/eristoddle/veneer/blob/70a8e18716dd7e709f48755ee9655073d48a1a29/packages/api/src/index.ts#L4242)

One changed stretch of a document change: `from`..`to` is the replaced range in the text before
the change, `inserted` the length of what took its place. A change lists its stretches sorted
and apart, so a position maps through them in order (Epic 66, Story 66.2).

## Properties

### from

> **from**: `number`

Defined in: [index.ts:4243](https://github.com/eristoddle/veneer/blob/70a8e18716dd7e709f48755ee9655073d48a1a29/packages/api/src/index.ts#L4243)

***

### to

> **to**: `number`

Defined in: [index.ts:4244](https://github.com/eristoddle/veneer/blob/70a8e18716dd7e709f48755ee9655073d48a1a29/packages/api/src/index.ts#L4244)

***

### inserted

> **inserted**: `number`

Defined in: [index.ts:4245](https://github.com/eristoddle/veneer/blob/70a8e18716dd7e709f48755ee9655073d48a1a29/packages/api/src/index.ts#L4245)
