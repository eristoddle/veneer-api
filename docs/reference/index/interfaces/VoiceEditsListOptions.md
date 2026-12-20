# Interface: VoiceEditsListOptions

Defined in: [index.ts:7128](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L7128)

What `api.voiceEdits.list` takes.

## Properties

### limit?

> `optional` **limit?**: `number`

Defined in: [index.ts:7130](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L7130)

The most edits to return, newest first (default and ceiling `MAX_VOICE_EDITS_LIST`).

***

### since?

> `optional` **since?**: `number`

Defined in: [index.ts:7132](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L7132)

Only edits kept after this time (milliseconds); for "how many are new since I last looked".
