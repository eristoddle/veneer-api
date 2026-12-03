# Interface: FormField

Defined in: [index.ts:2825](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L2825)

One typed field of a `FormView`.

## Properties

### id

> **id**: `string`

Defined in: [index.ts:2827](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L2827)

Unique within the form; reaches `onFormChange` and the submit values.

***

### type

> **type**: [`FormFieldType`](../type-aliases/FormFieldType.md)

Defined in: [index.ts:2828](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L2828)

***

### label

> **label**: `string`

Defined in: [index.ts:2829](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L2829)

***

### hint?

> `optional` **hint?**: `string`

Defined in: [index.ts:2831](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L2831)

A line under the field in the caption type.

***

### hintAction?

> `optional` **hintAction?**: `string`

Defined in: [index.ts:2836](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L2836)

Makes the hint a link: clicking it reaches `api.surfaces.onAction` with this action ID (Story
13.3). Ignored without a `hint`.

***

### value

> **value**: [`FormValue`](../type-aliases/FormValue.md)

Defined in: [index.ts:2837](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L2837)

***

### error?

> `optional` **error?**: `string`

Defined in: [index.ts:2839](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L2839)

Shown under the field in the emphasis color; the plugin sets and clears it.

***

### options?

> `optional` **options?**: `object`[]

Defined in: [index.ts:2841](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L2841)

The choices of a `choice` field.

#### value

> **value**: `string`

#### label

> **label**: `string`

***

### placeholder?

> `optional` **placeholder?**: `string`

Defined in: [index.ts:2842](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L2842)

***

### suggestions?

> `optional` **suggestions?**: `string`[]

Defined in: [index.ts:2847](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L2847)

Values offered as the writer types in a `text` or `tags` field. The field still takes any
value. Added in 0.68.0.
