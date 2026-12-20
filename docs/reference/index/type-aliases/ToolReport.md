# Type Alias: ToolReport

> **ToolReport** = (`options`) => `void`

Defined in: [index.ts:4398](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L4398)

Shows options that have arrived so far while the handler is still running (Story 5.6). Each
call replaces the earlier one; the returned Result is the final answer. The last row is shown
as partial, so give only options that are complete.

## Parameters

### options

`string`[]

## Returns

`void`
