# Interface: SpeechReadStatus

Defined in: [index.ts:6761](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L6761)

Where a read is (`api.speech.readStatus`). Added in 0.79.0.

## Properties

### state

> **state**: `"idle"` \| `"reading"` \| `"paused"`

Defined in: [index.ts:6763](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L6763)

`idle` (no read), `reading`, or `paused`.

***

### speed

> **speed**: `number`

Defined in: [index.ts:6765](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L6765)

The playback speed, 1 being normal.
