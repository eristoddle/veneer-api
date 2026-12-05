# Interface: SpeechReadStatus

Defined in: [index.ts:6287](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L6287)

Where a read is (`api.speech.readStatus`). Added in 0.79.0.

## Properties

### state

> **state**: `"idle"` \| `"reading"` \| `"paused"`

Defined in: [index.ts:6289](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L6289)

`idle` (no read), `reading`, or `paused`.

***

### speed

> **speed**: `number`

Defined in: [index.ts:6291](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L6291)

The playback speed, 1 being normal.
