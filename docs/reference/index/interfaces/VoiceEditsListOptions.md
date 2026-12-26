# Interface: VoiceEditsListOptions

Defined in: [index.ts:7282](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L7282)

What `api.voiceEdits.list` takes.

## Properties

### limit?

> `optional` **limit?**: `number`

Defined in: [index.ts:7284](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L7284)

The most edits to return, newest first (default and ceiling `MAX_VOICE_EDITS_LIST`).

***

### since?

> `optional` **since?**: `number`

Defined in: [index.ts:7286](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L7286)

Only edits kept after this time (milliseconds); for "how many are new since I last looked".
