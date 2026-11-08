# Interface: VaultTrashedEvent

Defined in: [index.ts:182](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/index.ts#L182)

Emitted after `api.vault.trash` moved something to the OS trash (FR-10).

## Extends

- [`VeneerEvent`](VeneerEvent.md)

## Properties

### type

> `readonly` **type**: `"vault:trashed"`

Defined in: [index.ts:183](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/index.ts#L183)

#### Overrides

[`VeneerEvent`](VeneerEvent.md).[`type`](VeneerEvent.md#type)

***

### path

> `readonly` **path**: `string`

Defined in: [index.ts:184](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/index.ts#L184)

***

### kind

> `readonly` **kind**: `"file"` \| `"folder"`

Defined in: [index.ts:185](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/index.ts#L185)
