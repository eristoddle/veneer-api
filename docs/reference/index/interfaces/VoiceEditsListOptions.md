# Interface: VoiceEditsListOptions

Defined in: [index.ts:7283](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L7283)

What `api.voiceEdits.list` takes.

## Properties

### limit?

> `optional` **limit?**: `number`

Defined in: [index.ts:7285](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L7285)

The most edits to return, newest first (default and ceiling `MAX_VOICE_EDITS_LIST`).

***

### since?

> `optional` **since?**: `number`

Defined in: [index.ts:7287](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L7287)

Only edits kept after this time (milliseconds); for "how many are new since I last looked".
