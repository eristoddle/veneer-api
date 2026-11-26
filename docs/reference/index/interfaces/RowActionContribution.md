# Interface: RowActionContribution

Defined in: [index.ts:2486](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/index.ts#L2486)

A row action contribution (FR-10, AD-4, AD-5), declared in a surface's `rowActions`. `id` is
`<pluginId>:<name>`; `title` labels it in the row's native right-click menu; `appliesTo`
says which rows offer it; `key` (optional, an accelerator such as `F2`, `Cmd+Backspace`, or
`Shift+Cmd+M`) starts it on the focused row while the panel has focus, and needs a modifier
unless it is a function key, so letters still filter. `prompt` is the confirmation's or the
folder card's text, with `{name}` standing for the row's label (default: the title); `verb`
is the confirmation hint's word (default `confirm`).

## Extended by

- [`ContributedRowAction`](ContributedRowAction.md)

## Properties

### id

> **id**: `string`

Defined in: [index.ts:2487](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/index.ts#L2487)

***

### title

> **title**: `string`

Defined in: [index.ts:2488](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/index.ts#L2488)

***

### input

> **input**: [`RowActionInput`](../type-aliases/RowActionInput.md)

Defined in: [index.ts:2489](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/index.ts#L2489)

***

### appliesTo

> **appliesTo**: [`RowActionTarget`](../type-aliases/RowActionTarget.md)[]

Defined in: [index.ts:2490](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/index.ts#L2490)

***

### key?

> `optional` **key?**: `string`

Defined in: [index.ts:2491](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/index.ts#L2491)

***

### prompt?

> `optional` **prompt?**: `string`

Defined in: [index.ts:2492](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/index.ts#L2492)

***

### verb?

> `optional` **verb?**: `string`

Defined in: [index.ts:2493](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/index.ts#L2493)

***

### button?

> `optional` **button?**: `object`

Defined in: [index.ts:2500](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/index.ts#L2500)

Also draw this action as a small icon button at the right end of each row it applies to
(Story 87.1). It shows while the pointer is over the row or the row is highlighted, never
otherwise. Only an action with `input: 'none'` may have one; at most one button is drawn per
row (a second declared one stays in the menu). `icon` is a Lucide name in kebab case.

#### icon

> **icon**: `string`

***

### contributedBy?

> `optional` **contributedBy?**: `string`

Defined in: [index.ts:2505](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/index.ts#L2505)

Set by the kernel, never in a manifest: the ID of the plugin that contributed this action to
a surface it does not own (`contributes.rowActions`). Absent on the owner's own actions.
