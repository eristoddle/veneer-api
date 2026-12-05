# Interface: ContributedRowAction

Defined in: [index.ts:2538](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L2538)

A row action a plugin adds to a surface another plugin owns (Story 17.1, AD-5), declared in
`contributes.rowActions` with the `surface` it targets (for the Files panel, `files:tree`). It
is a `RowActionContribution` limited to the `confirm` and `none` inputs, since the other inputs
drive the owner's tree. The kernel lists it after the owner's items, and the contributing plugin
handles it with `api.surfaces.onRowAction(surface, handler)`; the handler gets the row's ID (for
the Files panel, the project-relative path, which `api.vault` takes). Turning the plugin off
removes it.

## Extends

- [`RowActionContribution`](RowActionContribution.md)

## Properties

### id

> **id**: `string`

Defined in: [index.ts:2508](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L2508)

#### Inherited from

[`RowActionContribution`](RowActionContribution.md).[`id`](RowActionContribution.md#id)

***

### title

> **title**: `string`

Defined in: [index.ts:2509](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L2509)

#### Inherited from

[`RowActionContribution`](RowActionContribution.md).[`title`](RowActionContribution.md#title)

***

### input

> **input**: [`RowActionInput`](../type-aliases/RowActionInput.md)

Defined in: [index.ts:2510](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L2510)

#### Inherited from

[`RowActionContribution`](RowActionContribution.md).[`input`](RowActionContribution.md#input)

***

### appliesTo

> **appliesTo**: [`RowActionTarget`](../type-aliases/RowActionTarget.md)[]

Defined in: [index.ts:2511](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L2511)

#### Inherited from

[`RowActionContribution`](RowActionContribution.md).[`appliesTo`](RowActionContribution.md#appliesto)

***

### key?

> `optional` **key?**: `string`

Defined in: [index.ts:2512](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L2512)

#### Inherited from

[`RowActionContribution`](RowActionContribution.md).[`key`](RowActionContribution.md#key)

***

### prompt?

> `optional` **prompt?**: `string`

Defined in: [index.ts:2513](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L2513)

#### Inherited from

[`RowActionContribution`](RowActionContribution.md).[`prompt`](RowActionContribution.md#prompt)

***

### verb?

> `optional` **verb?**: `string`

Defined in: [index.ts:2514](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L2514)

#### Inherited from

[`RowActionContribution`](RowActionContribution.md).[`verb`](RowActionContribution.md#verb)

***

### button?

> `optional` **button?**: `object`

Defined in: [index.ts:2521](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L2521)

Also draw this action as a small icon button at the right end of each row it applies to
(Story 87.1). It shows while the pointer is over the row or the row is highlighted, never
otherwise. Only an action with `input: 'none'` may have one; at most one button is drawn per
row (a second declared one stays in the menu). `icon` is a Lucide name in kebab case.

#### icon

> **icon**: `string`

#### Inherited from

[`RowActionContribution`](RowActionContribution.md).[`button`](RowActionContribution.md#button)

***

### contributedBy?

> `optional` **contributedBy?**: `string`

Defined in: [index.ts:2526](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L2526)

Set by the kernel, never in a manifest: the ID of the plugin that contributed this action to
a surface it does not own (`contributes.rowActions`). Absent on the owner's own actions.

#### Inherited from

[`RowActionContribution`](RowActionContribution.md).[`contributedBy`](RowActionContribution.md#contributedby)

***

### surface

> **surface**: `string`

Defined in: [index.ts:2539](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L2539)
