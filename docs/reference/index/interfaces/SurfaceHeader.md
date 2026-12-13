# Interface: SurfaceHeader

Defined in: [index.ts:3160](https://github.com/eristoddle/veneer/blob/0389e4afce2718c345f93c7ecf099f3608032e30/packages/api/src/index.ts#L3160)

What the kernel draws at the top of a page or modal surface (`api.surfaces.setHeader`, 0.85.0).
`title` is 1 to 120 characters; `detail` is at most 120. A `switch` has 2 to 4 options and a
`value` that is one of them; `actions` has at most 4 entries, each an icon button when it has
an `icon` (its label is the tooltip), else a small text button. IDs are unique across the
switch and the actions.

## Properties

### title

> **title**: `string`

Defined in: [index.ts:3161](https://github.com/eristoddle/veneer/blob/0389e4afce2718c345f93c7ecf099f3608032e30/packages/api/src/index.ts#L3161)

***

### detail?

> `optional` **detail?**: `string`

Defined in: [index.ts:3162](https://github.com/eristoddle/veneer/blob/0389e4afce2718c345f93c7ecf099f3608032e30/packages/api/src/index.ts#L3162)

***

### switch?

> `optional` **switch?**: `object`

Defined in: [index.ts:3163](https://github.com/eristoddle/veneer/blob/0389e4afce2718c345f93c7ecf099f3608032e30/packages/api/src/index.ts#L3163)

#### options

> **options**: `object`[]

#### value

> **value**: `string`

***

### actions?

> `optional` **actions?**: `object`[]

Defined in: [index.ts:3164](https://github.com/eristoddle/veneer/blob/0389e4afce2718c345f93c7ecf099f3608032e30/packages/api/src/index.ts#L3164)

#### id

> **id**: `string`

#### label

> **label**: `string`

#### icon?

> `optional` **icon?**: `string`
