# Interface: VaultSavedEvent

Defined in: [index.ts:106](https://github.com/eristoddle/veneer/blob/c9b6f52c56f343fbe23e3a48e49f0e5939db8365/packages/api/src/index.ts#L106)

Emitted after a document save resolves (AD-8). `path` is the API path: project-relative with
`/` for a project file, absolute for a loose one. `content` is the saved text (`\n` endings).

## Extends

- [`VeneerEvent`](VeneerEvent.md)

## Properties

### type

> `readonly` **type**: `"vault:saved"`

Defined in: [index.ts:107](https://github.com/eristoddle/veneer/blob/c9b6f52c56f343fbe23e3a48e49f0e5939db8365/packages/api/src/index.ts#L107)

#### Overrides

[`VeneerEvent`](VeneerEvent.md).[`type`](VeneerEvent.md#type)

***

### path

> `readonly` **path**: `string`

Defined in: [index.ts:108](https://github.com/eristoddle/veneer/blob/c9b6f52c56f343fbe23e3a48e49f0e5939db8365/packages/api/src/index.ts#L108)

***

### content

> `readonly` **content**: `string`

Defined in: [index.ts:109](https://github.com/eristoddle/veneer/blob/c9b6f52c56f343fbe23e3a48e49f0e5939db8365/packages/api/src/index.ts#L109)
