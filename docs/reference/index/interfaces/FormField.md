# Interface: FormField

Defined in: [index.ts:2947](https://github.com/eristoddle/veneer/blob/0389e4afce2718c345f93c7ecf099f3608032e30/packages/api/src/index.ts#L2947)

One typed field of a `FormView`.

## Properties

### id

> **id**: `string`

Defined in: [index.ts:2949](https://github.com/eristoddle/veneer/blob/0389e4afce2718c345f93c7ecf099f3608032e30/packages/api/src/index.ts#L2949)

Unique within the form; reaches `onFormChange` and the submit values.

***

### type

> **type**: [`FormFieldType`](../type-aliases/FormFieldType.md)

Defined in: [index.ts:2950](https://github.com/eristoddle/veneer/blob/0389e4afce2718c345f93c7ecf099f3608032e30/packages/api/src/index.ts#L2950)

***

### label

> **label**: `string`

Defined in: [index.ts:2951](https://github.com/eristoddle/veneer/blob/0389e4afce2718c345f93c7ecf099f3608032e30/packages/api/src/index.ts#L2951)

***

### hint?

> `optional` **hint?**: `string`

Defined in: [index.ts:2953](https://github.com/eristoddle/veneer/blob/0389e4afce2718c345f93c7ecf099f3608032e30/packages/api/src/index.ts#L2953)

A line under the field in the caption type.

***

### hintAction?

> `optional` **hintAction?**: `string`

Defined in: [index.ts:2958](https://github.com/eristoddle/veneer/blob/0389e4afce2718c345f93c7ecf099f3608032e30/packages/api/src/index.ts#L2958)

Makes the hint a link: clicking it reaches `api.surfaces.onAction` with this action ID (Story
13.3). Ignored without a `hint`.

***

### value

> **value**: [`FormValue`](../type-aliases/FormValue.md)

Defined in: [index.ts:2959](https://github.com/eristoddle/veneer/blob/0389e4afce2718c345f93c7ecf099f3608032e30/packages/api/src/index.ts#L2959)

***

### error?

> `optional` **error?**: `string`

Defined in: [index.ts:2961](https://github.com/eristoddle/veneer/blob/0389e4afce2718c345f93c7ecf099f3608032e30/packages/api/src/index.ts#L2961)

Shown under the field in the emphasis color; the plugin sets and clears it.

***

### options?

> `optional` **options?**: `object`[]

Defined in: [index.ts:2963](https://github.com/eristoddle/veneer/blob/0389e4afce2718c345f93c7ecf099f3608032e30/packages/api/src/index.ts#L2963)

The choices of a `choice` field.

#### value

> **value**: `string`

#### label

> **label**: `string`

***

### placeholder?

> `optional` **placeholder?**: `string`

Defined in: [index.ts:2964](https://github.com/eristoddle/veneer/blob/0389e4afce2718c345f93c7ecf099f3608032e30/packages/api/src/index.ts#L2964)

***

### suggestions?

> `optional` **suggestions?**: `string`[]

Defined in: [index.ts:2969](https://github.com/eristoddle/veneer/blob/0389e4afce2718c345f93c7ecf099f3608032e30/packages/api/src/index.ts#L2969)

Values offered as the writer types in a `text` or `tags` field. The field still takes any
value. Added in 0.68.0.

***

### items?

> `optional` **items?**: [`ChecklistItem`](ChecklistItem.md)[]

Defined in: [index.ts:2991](https://github.com/eristoddle/veneer/blob/0389e4afce2718c345f93c7ecf099f3608032e30/packages/api/src/index.ts#L2991)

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

Defined in: [index.ts:2996](https://github.com/eristoddle/veneer/blob/0389e4afce2718c345f93c7ecf099f3608032e30/packages/api/src/index.ts#L2996)

The `group`s a `checklist` draws open at first. A group holding a ticked item is always open.
Added in 0.107.0.

***

### action?

> `optional` **action?**: `object`

Defined in: [index.ts:3015](https://github.com/eristoddle/veneer/blob/0389e4afce2718c345f93c7ecf099f3608032e30/packages/api/src/index.ts#L3015)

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
