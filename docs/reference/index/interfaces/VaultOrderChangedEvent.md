# Interface: VaultOrderChangedEvent

Defined in: [index.ts:226](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L226)

Emitted after the project's document order changed (Epic 46): a `setOrder`, or a rename, move,
or trash that the order followed. `folder` is the project-relative folder (`''` for the root).

## Extends

- [`VeneerEvent`](VeneerEvent.md)

## Properties

### type

> `readonly` **type**: `"vault:order-changed"`

Defined in: [index.ts:227](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L227)

#### Overrides

[`VeneerEvent`](VeneerEvent.md).[`type`](VeneerEvent.md#type)

***

### folder

> `readonly` **folder**: `string`

Defined in: [index.ts:228](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L228)
