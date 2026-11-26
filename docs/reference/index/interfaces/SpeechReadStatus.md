# Interface: SpeechReadStatus

Defined in: [index.ts:5973](https://github.com/eristoddle/veneer/blob/70a8e18716dd7e709f48755ee9655073d48a1a29/packages/api/src/index.ts#L5973)

Where a read is (`api.speech.readStatus`). Added in 0.79.0.

## Properties

### state

> **state**: `"idle"` \| `"reading"` \| `"paused"`

Defined in: [index.ts:5975](https://github.com/eristoddle/veneer/blob/70a8e18716dd7e709f48755ee9655073d48a1a29/packages/api/src/index.ts#L5975)

`idle` (no read), `reading`, or `paused`.

***

### speed

> **speed**: `number`

Defined in: [index.ts:5977](https://github.com/eristoddle/veneer/blob/70a8e18716dd7e709f48755ee9655073d48a1a29/packages/api/src/index.ts#L5977)

The playback speed, 1 being normal.
