# Interface: VaultTrashedEvent

Defined in: index.ts:232

Emitted after `api.vault.trash` moved something to the OS trash (FR-10).

## Extends

- [`VeneerEvent`](VeneerEvent.md)

## Properties

### type

> `readonly` **type**: `"vault:trashed"`

Defined in: index.ts:233

#### Overrides

[`VeneerEvent`](VeneerEvent.md).[`type`](VeneerEvent.md#type)

***

### path

> `readonly` **path**: `string`

Defined in: index.ts:234

***

### kind

> `readonly` **kind**: `"file"` \| `"folder"`

Defined in: index.ts:235
