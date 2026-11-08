# Interface: DomView

Defined in: [index.ts:1935](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/index.ts#L1935)

The raw-DOM escape hatch (AD-4). @unstable: may change or go away in any minor version.
The kernel still owns the frame, tabs, Esc, open/close, and width; `mount` fills the element
it is given (style only with `--vn-*` variables) and may return a disposable that runs when the
view is replaced or the panel unmounts. Typing in the focused panel calls `filter` with the
whole query, Up/Down call `move(-1 | 1)`, Enter calls `activate`.

## Properties

### kind

> **kind**: `"dom"`

Defined in: [index.ts:1936](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/index.ts#L1936)

## Methods

### mount()

> **mount**(`element`): `void` \| [`Disposable`](Disposable.md)

Defined in: [index.ts:1937](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/index.ts#L1937)

#### Parameters

##### element

`HTMLElement`

#### Returns

`void` \| [`Disposable`](Disposable.md)

***

### filter()?

> `optional` **filter**(`query`): `void`

Defined in: [index.ts:1938](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/index.ts#L1938)

#### Parameters

##### query

`string`

#### Returns

`void`

***

### move()?

> `optional` **move**(`delta`): `void`

Defined in: [index.ts:1939](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/index.ts#L1939)

#### Parameters

##### delta

`number`

#### Returns

`void`

***

### activate()?

> `optional` **activate**(): `void`

Defined in: [index.ts:1940](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/index.ts#L1940)

#### Returns

`void`
