# Type Alias: ToolReport

> **ToolReport** = (`options`) => `void`

Defined in: [index.ts:4015](https://github.com/eristoddle/veneer/blob/5b2c11759af2cfb743730e3eed6a31f2f17a3bf8/packages/api/src/index.ts#L4015)

Shows options that have arrived so far while the handler is still running (Story 5.6). Each
call replaces the earlier one; the returned Result is the final answer. The last row is shown
as partial, so give only options that are complete.

## Parameters

### options

`string`[]

## Returns

`void`
