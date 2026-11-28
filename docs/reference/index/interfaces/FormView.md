# Interface: FormView

Defined in: [index.ts:2846](https://github.com/eristoddle/veneer/blob/058f75cca8ca9435ba2615f5a23659d965a67a2b/packages/api/src/index.ts#L2846)

A form (Story 9.25): typed fields the kernel draws, so a plugin never draws its own inputs
(AD-4). Each change reaches `api.surfaces.onFormChange`; Cmd+Enter or the submit button
(shown only with `submitLabel`) reaches `api.surfaces.onFormSubmit`. The kernel never applies
a value itself: the plugin sets the next view. The writer's in-progress text stays in a field
until a view brings a different `value` for it. Works in a panel, the modal, and a split's detail.

## Properties

### kind

> **kind**: `"form"`

Defined in: [index.ts:2847](https://github.com/eristoddle/veneer/blob/058f75cca8ca9435ba2615f5a23659d965a67a2b/packages/api/src/index.ts#L2847)

***

### fields

> **fields**: [`FormField`](FormField.md)[]

Defined in: [index.ts:2848](https://github.com/eristoddle/veneer/blob/058f75cca8ca9435ba2615f5a23659d965a67a2b/packages/api/src/index.ts#L2848)

***

### submitLabel?

> `optional` **submitLabel?**: `string`

Defined in: [index.ts:2849](https://github.com/eristoddle/veneer/blob/058f75cca8ca9435ba2615f5a23659d965a67a2b/packages/api/src/index.ts#L2849)

***

### note?

> `optional` **note?**: `string`

Defined in: [index.ts:2851](https://github.com/eristoddle/veneer/blob/058f75cca8ca9435ba2615f5a23659d965a67a2b/packages/api/src/index.ts#L2851)

A line above the fields.

***

### noteAction?

> `optional` **noteAction?**: `object`

Defined in: [index.ts:2857](https://github.com/eristoddle/veneer/blob/058f75cca8ca9435ba2615f5a23659d965a67a2b/packages/api/src/index.ts#L2857)

A small button the kernel draws above the fields (Story 58.10), for something the whole form is
about, such as "Edit in page" on a form of front matter. Pressing it reaches
`api.surfaces.onAction(surfaceId, id)`. Added in 0.70.0.

#### id

> **id**: `string`

#### label

> **label**: `string`
