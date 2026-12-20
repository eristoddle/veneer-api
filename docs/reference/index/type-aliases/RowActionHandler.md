# Type Alias: RowActionHandler

> **RowActionHandler** = (`actionId`, `rowId`, `value?`) => `unknown`

Defined in: [index.ts:2715](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L2715)

A row action's handler: `rowId` is the row it was started on (`''` for the root); `value` is
what the kernel asked for (see `RowActionInput`). It may resolve to the ID of a row to focus
afterwards, e.g. the renamed row's new ID. A rejection keeps a name field open; a vault
refusal from `api.vault` already raised the kernel's notice.

## Parameters

### actionId

`string`

### rowId

`string`

### value?

`string`

## Returns

`unknown`
