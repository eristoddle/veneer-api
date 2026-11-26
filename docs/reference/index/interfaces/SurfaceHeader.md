# Interface: SurfaceHeader

Defined in: [index.ts:2923](https://github.com/eristoddle/veneer/blob/70a8e18716dd7e709f48755ee9655073d48a1a29/packages/api/src/index.ts#L2923)

What the kernel draws at the top of a page or modal surface (`api.surfaces.setHeader`, 0.85.0).
`title` is 1 to 120 characters; `detail` is at most 120. A `switch` has 2 to 4 options and a
`value` that is one of them; `actions` has at most 4 entries, each an icon button when it has
an `icon` (its label is the tooltip), else a small text button. IDs are unique across the
switch and the actions.

## Properties

### title

> **title**: `string`

Defined in: [index.ts:2924](https://github.com/eristoddle/veneer/blob/70a8e18716dd7e709f48755ee9655073d48a1a29/packages/api/src/index.ts#L2924)

***

### detail?

> `optional` **detail?**: `string`

Defined in: [index.ts:2925](https://github.com/eristoddle/veneer/blob/70a8e18716dd7e709f48755ee9655073d48a1a29/packages/api/src/index.ts#L2925)

***

### switch?

> `optional` **switch?**: `object`

Defined in: [index.ts:2926](https://github.com/eristoddle/veneer/blob/70a8e18716dd7e709f48755ee9655073d48a1a29/packages/api/src/index.ts#L2926)

#### options

> **options**: `object`[]

#### value

> **value**: `string`

***

### actions?

> `optional` **actions?**: `object`[]

Defined in: [index.ts:2927](https://github.com/eristoddle/veneer/blob/70a8e18716dd7e709f48755ee9655073d48a1a29/packages/api/src/index.ts#L2927)

#### id

> **id**: `string`

#### label

> **label**: `string`

#### icon?

> `optional` **icon?**: `string`
