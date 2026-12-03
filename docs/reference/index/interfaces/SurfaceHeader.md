# Interface: SurfaceHeader

Defined in: [index.ts:2992](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L2992)

What the kernel draws at the top of a page or modal surface (`api.surfaces.setHeader`, 0.85.0).
`title` is 1 to 120 characters; `detail` is at most 120. A `switch` has 2 to 4 options and a
`value` that is one of them; `actions` has at most 4 entries, each an icon button when it has
an `icon` (its label is the tooltip), else a small text button. IDs are unique across the
switch and the actions.

## Properties

### title

> **title**: `string`

Defined in: [index.ts:2993](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L2993)

***

### detail?

> `optional` **detail?**: `string`

Defined in: [index.ts:2994](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L2994)

***

### switch?

> `optional` **switch?**: `object`

Defined in: [index.ts:2995](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L2995)

#### options

> **options**: `object`[]

#### value

> **value**: `string`

***

### actions?

> `optional` **actions?**: `object`[]

Defined in: [index.ts:2996](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L2996)

#### id

> **id**: `string`

#### label

> **label**: `string`

#### icon?

> `optional` **icon?**: `string`
