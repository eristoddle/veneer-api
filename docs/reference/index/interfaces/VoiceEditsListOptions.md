# Interface: VoiceEditsListOptions

Defined in: [index.ts:6998](https://github.com/eristoddle/veneer/blob/0389e4afce2718c345f93c7ecf099f3608032e30/packages/api/src/index.ts#L6998)

What `api.voiceEdits.list` takes.

## Properties

### limit?

> `optional` **limit?**: `number`

Defined in: [index.ts:7000](https://github.com/eristoddle/veneer/blob/0389e4afce2718c345f93c7ecf099f3608032e30/packages/api/src/index.ts#L7000)

The most edits to return, newest first (default and ceiling `MAX_VOICE_EDITS_LIST`).

***

### since?

> `optional` **since?**: `number`

Defined in: [index.ts:7002](https://github.com/eristoddle/veneer/blob/0389e4afce2718c345f93c7ecf099f3608032e30/packages/api/src/index.ts#L7002)

Only edits kept after this time (milliseconds); for "how many are new since I last looked".
