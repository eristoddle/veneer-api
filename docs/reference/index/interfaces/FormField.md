# Interface: FormField

Defined in: [index.ts:3055](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L3055)

One typed field of a `FormView`.

## Properties

### id

> **id**: `string`

Defined in: [index.ts:3057](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L3057)

Unique within the form; reaches `onFormChange` and the submit values.

***

### type

> **type**: [`FormFieldType`](../type-aliases/FormFieldType.md)

Defined in: [index.ts:3058](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L3058)

***

### label

> **label**: `string`

Defined in: [index.ts:3059](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L3059)

***

### hint?

> `optional` **hint?**: `string`

Defined in: [index.ts:3061](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L3061)

A line under the field in the caption type.

***

### hintAction?

> `optional` **hintAction?**: `string`

Defined in: [index.ts:3066](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L3066)

Makes the hint a link: clicking it reaches `api.surfaces.onAction` with this action ID (Story
13.3). Ignored without a `hint`.

***

### value

> **value**: [`FormValue`](../type-aliases/FormValue.md)

Defined in: [index.ts:3067](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L3067)

***

### error?

> `optional` **error?**: `string`

Defined in: [index.ts:3069](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L3069)

Shown under the field in the emphasis color; the plugin sets and clears it.

***

### options?

> `optional` **options?**: `object`[]

Defined in: [index.ts:3071](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L3071)

The choices of a `choice` field.

#### value

> **value**: `string`

#### label

> **label**: `string`

***

### placeholder?

> `optional` **placeholder?**: `string`

Defined in: [index.ts:3072](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L3072)

***

### suggestions?

> `optional` **suggestions?**: `string`[]

Defined in: [index.ts:3077](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L3077)

Values offered as the writer types in a `text` or `tags` field. The field still takes any
value. Added in 0.68.0.

***

### items?

> `optional` **items?**: [`ChecklistItem`](ChecklistItem.md)[]

Defined in: [index.ts:3099](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L3099)

The tick boxes of a `checklist` field, drawn in the order given under one heading per
`group`. Each heading shows "n of m" ticked and opens and closes. With more than 12 items a
filter line appears above the list. At most 5,000 items (`MAX_CHECKLIST_ITEMS`). Added in
0.107.0.

#### Example

```ts
const field: FormField = {
  id: 'samples',
  type: 'checklist',
  label: 'Pieces to learn from',
  value: ['posts/one.md'],
  items: [
    { value: 'posts/one.md', label: 'one.md', group: 'posts' },
    { value: 'posts/two.md', label: 'two.md', group: 'posts', detail: '1,200 words' }
  ],
  open: ['posts']
}
```

***

### open?

> `optional` **open?**: `string`[]

Defined in: [index.ts:3104](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L3104)

The `group`s a `checklist` draws open at first. A group holding a ticked item is always open.
Added in 0.107.0.

***

### action?

> `optional` **action?**: `object`

Defined in: [index.ts:3123](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L3123)

A small button the kernel draws under the field, after its hint, for something the field is
about, such as "Add a folder" under a list of files. Pressing it reaches
`api.surfaces.onAction(surfaceId, id)`. `hintAction` draws a link and stays for navigation
only. Added in 0.107.0.

#### id

> **id**: `string`

#### label

> **label**: `string`

#### Example

```ts
const field: FormField = {
  id: 'folders',
  type: 'checklist',
  label: 'From your folders',
  value: [],
  items: [],
  action: { id: 'add-folder', label: 'Add a folder' }
}
```
