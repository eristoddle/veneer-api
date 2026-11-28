# Interface: ProjectDataChangedEvent

Defined in: [index.ts:7232](https://github.com/eristoddle/veneer/blob/c6b7b8000559bd98d7da1a88cba5a9380b8b3a36/packages/api/src/index.ts#L7232)

Emitted to the owning plugin only, when a pull, checkout, or merge (or any tool outside Veneer)
changes or removes one of its `api.projectData` files. Veneer's own writes do not emit it.

## Extends

- [`VeneerEvent`](VeneerEvent.md)

## Properties

### type

> `readonly` **type**: `"project-data:changed"`

Defined in: [index.ts:7233](https://github.com/eristoddle/veneer/blob/c6b7b8000559bd98d7da1a88cba5a9380b8b3a36/packages/api/src/index.ts#L7233)

#### Overrides

[`VeneerEvent`](VeneerEvent.md).[`type`](VeneerEvent.md#type)

***

### key

> `readonly` **key**: `string`

Defined in: [index.ts:7234](https://github.com/eristoddle/veneer/blob/c6b7b8000559bd98d7da1a88cba5a9380b8b3a36/packages/api/src/index.ts#L7234)
