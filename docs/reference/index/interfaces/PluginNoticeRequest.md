# Interface: PluginNoticeRequest

Defined in: [index.ts:6489](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L6489)

What a plugin asks the kernel to show with `api.notify` (Story 9.20).

## Properties

### message

> **message**: `string`

Defined in: [index.ts:6491](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L6491)

One plain sentence: up to `MAX_NOTICE_MESSAGE` characters, on one line.

***

### action?

> `optional` **action?**: `object`

Defined in: [index.ts:6493](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L6493)

A button that opens one of the plugin's declared surfaces.

#### label

> **label**: `string`

Up to `MAX_NOTICE_ACTION_LABEL` characters.

#### surface

> **surface**: `string`

The ID of a surface the plugin's manifest declares.
