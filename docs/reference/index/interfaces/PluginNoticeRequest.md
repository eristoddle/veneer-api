# Interface: PluginNoticeRequest

Defined in: [index.ts:5817](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/index.ts#L5817)

What a plugin asks the kernel to show with `api.notify` (Story 9.20).

## Properties

### message

> **message**: `string`

Defined in: [index.ts:5819](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/index.ts#L5819)

One plain sentence: up to `MAX_NOTICE_MESSAGE` characters, on one line.

***

### action?

> `optional` **action?**: `object`

Defined in: [index.ts:5821](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/index.ts#L5821)

A button that opens one of the plugin's declared surfaces.

#### label

> **label**: `string`

Up to `MAX_NOTICE_ACTION_LABEL` characters.

#### surface

> **surface**: `string`

The ID of a surface the plugin's manifest declares.
