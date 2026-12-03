# Interface: DomView

Defined in: [index.ts:2793](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L2793)

The raw-DOM escape hatch (AD-4). @unstable: may change or go away in any minor version.
The kernel still owns the frame, tabs, Esc, open/close, and width; `mount` fills the element
it is given (style only with `--vn-*` variables) and may return a disposable that runs when the
view is replaced or the panel unmounts. Typing in the focused panel calls `filter` with the
whole query, Up/Down call `move(-1 | 1)`, Enter calls `activate`.

## Properties

### kind

> **kind**: `"dom"`

Defined in: [index.ts:2794](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L2794)

## Methods

### mount()

> **mount**(`element`): `void` \| [`Disposable`](Disposable.md)

Defined in: [index.ts:2795](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L2795)

#### Parameters

##### element

`HTMLElement`

#### Returns

`void` \| [`Disposable`](Disposable.md)

***

### filter()?

> `optional` **filter**(`query`): `void`

Defined in: [index.ts:2796](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L2796)

#### Parameters

##### query

`string`

#### Returns

`void`

***

### move()?

> `optional` **move**(`delta`): `void`

Defined in: [index.ts:2797](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L2797)

#### Parameters

##### delta

`number`

#### Returns

`void`

***

### activate()?

> `optional` **activate**(): `void`

Defined in: [index.ts:2798](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L2798)

#### Returns

`void`
