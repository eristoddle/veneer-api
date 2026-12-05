# Type Alias: ToolReport

> **ToolReport** = (`options`) => `void`

Defined in: [index.ts:4209](https://github.com/eristoddle/veneer/blob/72125ecdcd9ac66e3bcfdd774a2a08feacd436f4/packages/api/src/index.ts#L4209)

Shows options that have arrived so far while the handler is still running (Story 5.6). Each
call replaces the earlier one; the returned Result is the final answer. The last row is shown
as partial, so give only options that are complete.

## Parameters

### options

`string`[]

## Returns

`void`
