# Interface: FormField

Defined in: [index.ts:2907](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L2907)

One typed field of a `FormView`.

## Properties

### id

> **id**: `string`

Defined in: [index.ts:2909](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L2909)

Unique within the form; reaches `onFormChange` and the submit values.

***

### type

> **type**: [`FormFieldType`](../type-aliases/FormFieldType.md)

Defined in: [index.ts:2910](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L2910)

***

### label

> **label**: `string`

Defined in: [index.ts:2911](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L2911)

***

### hint?

> `optional` **hint?**: `string`

Defined in: [index.ts:2913](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L2913)

A line under the field in the caption type.

***

### hintAction?

> `optional` **hintAction?**: `string`

Defined in: [index.ts:2918](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L2918)

Makes the hint a link: clicking it reaches `api.surfaces.onAction` with this action ID (Story
13.3). Ignored without a `hint`.

***

### value

> **value**: [`FormValue`](../type-aliases/FormValue.md)

Defined in: [index.ts:2919](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L2919)

***

### error?

> `optional` **error?**: `string`

Defined in: [index.ts:2921](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L2921)

Shown under the field in the emphasis color; the plugin sets and clears it.

***

### options?

> `optional` **options?**: `object`[]

Defined in: [index.ts:2923](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L2923)

The choices of a `choice` field.

#### value

> **value**: `string`

#### label

> **label**: `string`

***

### placeholder?

> `optional` **placeholder?**: `string`

Defined in: [index.ts:2924](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L2924)

***

### suggestions?

> `optional` **suggestions?**: `string`[]

Defined in: [index.ts:2929](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L2929)

Values offered as the writer types in a `text` or `tags` field. The field still takes any
value. Added in 0.68.0.
