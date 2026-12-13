# Interface: VoiceEditsListOptions

Defined in: [index.ts:6934](https://github.com/eristoddle/veneer/blob/997044c685bce8033e538c88a9c21d3a5c360643/packages/api/src/index.ts#L6934)

What `api.voiceEdits.list` takes.

## Properties

### limit?

> `optional` **limit?**: `number`

Defined in: [index.ts:6936](https://github.com/eristoddle/veneer/blob/997044c685bce8033e538c88a9c21d3a5c360643/packages/api/src/index.ts#L6936)

The most edits to return, newest first (default and ceiling `MAX_VOICE_EDITS_LIST`).

***

### since?

> `optional` **since?**: `number`

Defined in: [index.ts:6938](https://github.com/eristoddle/veneer/blob/997044c685bce8033e538c88a9c21d3a5c360643/packages/api/src/index.ts#L6938)

Only edits kept after this time (milliseconds); for "how many are new since I last looked".
