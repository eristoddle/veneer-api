# Interface: SpeechReadStatus

Defined in: [index.ts:6410](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/index.ts#L6410)

Where a read is (`api.speech.readStatus`). Added in 0.79.0.

## Properties

### state

> **state**: `"idle"` \| `"reading"` \| `"paused"`

Defined in: [index.ts:6412](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/index.ts#L6412)

`idle` (no read), `reading`, or `paused`.

***

### speed

> **speed**: `number`

Defined in: [index.ts:6414](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/index.ts#L6414)

The playback speed, 1 being normal.
