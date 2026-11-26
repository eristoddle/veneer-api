# Interface: FormView

Defined in: [index.ts:2826](https://github.com/eristoddle/veneer/blob/42e0723fe7fc96eea17b5d4a8f7aa08fc20b99c1/packages/api/src/index.ts#L2826)

A form (Story 9.25): typed fields the kernel draws, so a plugin never draws its own inputs
(AD-4). Each change reaches `api.surfaces.onFormChange`; Cmd+Enter or the submit button
(shown only with `submitLabel`) reaches `api.surfaces.onFormSubmit`. The kernel never applies
a value itself: the plugin sets the next view. The writer's in-progress text stays in a field
until a view brings a different `value` for it. Works in a panel, the modal, and a split's detail.

## Properties

### kind

> **kind**: `"form"`

Defined in: [index.ts:2827](https://github.com/eristoddle/veneer/blob/42e0723fe7fc96eea17b5d4a8f7aa08fc20b99c1/packages/api/src/index.ts#L2827)

***

### fields

> **fields**: [`FormField`](FormField.md)[]

Defined in: [index.ts:2828](https://github.com/eristoddle/veneer/blob/42e0723fe7fc96eea17b5d4a8f7aa08fc20b99c1/packages/api/src/index.ts#L2828)

***

### submitLabel?

> `optional` **submitLabel?**: `string`

Defined in: [index.ts:2829](https://github.com/eristoddle/veneer/blob/42e0723fe7fc96eea17b5d4a8f7aa08fc20b99c1/packages/api/src/index.ts#L2829)

***

### note?

> `optional` **note?**: `string`

Defined in: [index.ts:2831](https://github.com/eristoddle/veneer/blob/42e0723fe7fc96eea17b5d4a8f7aa08fc20b99c1/packages/api/src/index.ts#L2831)

A line above the fields.

***

### noteAction?

> `optional` **noteAction?**: `object`

Defined in: [index.ts:2837](https://github.com/eristoddle/veneer/blob/42e0723fe7fc96eea17b5d4a8f7aa08fc20b99c1/packages/api/src/index.ts#L2837)

A small button the kernel draws above the fields (Story 58.10), for something the whole form is
about, such as "Edit in page" on a form of front matter. Pressing it reaches
`api.surfaces.onAction(surfaceId, id)`. Added in 0.70.0.

#### id

> **id**: `string`

#### label

> **label**: `string`
