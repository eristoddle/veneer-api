# Type Alias: BlockRenderer

> **BlockRenderer** = (`block`, `signal`) => [`BlockResult`](BlockResult.md) \| `Promise`\<[`BlockResult`](BlockResult.md)\>

Defined in: [index.ts:2161](https://github.com/eristoddle/veneer/blob/c6b7b8000559bd98d7da1a88cba5a9380b8b3a36/packages/api/src/index.ts#L2161)

A renderer's handler. It runs after the editor is idle, only for blocks in or near the
viewport, and is aborted through `signal` after `BLOCK_RENDER_TIMEOUT_MS`. A throw, a
rejection, or a timeout leaves the plain block and raises one kernel notice naming the plugin.

## Parameters

### block

[`BlockInfo`](../interfaces/BlockInfo.md)

### signal

`AbortSignal`

## Returns

[`BlockResult`](BlockResult.md) \| `Promise`\<[`BlockResult`](BlockResult.md)\>
