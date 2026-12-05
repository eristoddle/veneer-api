# Interface: RowActionContribution

Defined in: [index.ts:2507](https://github.com/eristoddle/veneer/blob/72125ecdcd9ac66e3bcfdd774a2a08feacd436f4/packages/api/src/index.ts#L2507)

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

Defined in: [index.ts:2508](https://github.com/eristoddle/veneer/blob/72125ecdcd9ac66e3bcfdd774a2a08feacd436f4/packages/api/src/index.ts#L2508)

***

### title

> **title**: `string`

Defined in: [index.ts:2509](https://github.com/eristoddle/veneer/blob/72125ecdcd9ac66e3bcfdd774a2a08feacd436f4/packages/api/src/index.ts#L2509)

***

### input

> **input**: [`RowActionInput`](../type-aliases/RowActionInput.md)

Defined in: [index.ts:2510](https://github.com/eristoddle/veneer/blob/72125ecdcd9ac66e3bcfdd774a2a08feacd436f4/packages/api/src/index.ts#L2510)

***

### appliesTo

> **appliesTo**: [`RowActionTarget`](../type-aliases/RowActionTarget.md)[]

Defined in: [index.ts:2511](https://github.com/eristoddle/veneer/blob/72125ecdcd9ac66e3bcfdd774a2a08feacd436f4/packages/api/src/index.ts#L2511)

***

### key?

> `optional` **key?**: `string`

Defined in: [index.ts:2512](https://github.com/eristoddle/veneer/blob/72125ecdcd9ac66e3bcfdd774a2a08feacd436f4/packages/api/src/index.ts#L2512)

***

### prompt?

> `optional` **prompt?**: `string`

Defined in: [index.ts:2513](https://github.com/eristoddle/veneer/blob/72125ecdcd9ac66e3bcfdd774a2a08feacd436f4/packages/api/src/index.ts#L2513)

***

### verb?

> `optional` **verb?**: `string`

Defined in: [index.ts:2514](https://github.com/eristoddle/veneer/blob/72125ecdcd9ac66e3bcfdd774a2a08feacd436f4/packages/api/src/index.ts#L2514)

***

### button?

> `optional` **button?**: `object`

Defined in: [index.ts:2521](https://github.com/eristoddle/veneer/blob/72125ecdcd9ac66e3bcfdd774a2a08feacd436f4/packages/api/src/index.ts#L2521)

Also draw this action as a small icon button at the right end of each row it applies to
(Story 87.1). It shows while the pointer is over the row or the row is highlighted, never
otherwise. Only an action with `input: 'none'` may have one; at most one button is drawn per
row (a second declared one stays in the menu). `icon` is a Lucide name in kebab case.

#### icon

> **icon**: `string`

***

### contributedBy?

> `optional` **contributedBy?**: `string`

Defined in: [index.ts:2526](https://github.com/eristoddle/veneer/blob/72125ecdcd9ac66e3bcfdd774a2a08feacd436f4/packages/api/src/index.ts#L2526)

Set by the kernel, never in a manifest: the ID of the plugin that contributed this action to
a surface it does not own (`contributes.rowActions`). Absent on the owner's own actions.
