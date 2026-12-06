# Interface: SpeechReadStatus

Defined in: [index.ts:6348](https://github.com/eristoddle/veneer/blob/99919109a52a5082e950b10cb201421faaf8e64b/packages/api/src/index.ts#L6348)

Where a read is (`api.speech.readStatus`). Added in 0.79.0.

## Properties

### state

> **state**: `"idle"` \| `"reading"` \| `"paused"`

Defined in: [index.ts:6350](https://github.com/eristoddle/veneer/blob/99919109a52a5082e950b10cb201421faaf8e64b/packages/api/src/index.ts#L6350)

`idle` (no read), `reading`, or `paused`.

***

### speed

> **speed**: `number`

Defined in: [index.ts:6352](https://github.com/eristoddle/veneer/blob/99919109a52a5082e950b10cb201421faaf8e64b/packages/api/src/index.ts#L6352)

The playback speed, 1 being normal.
