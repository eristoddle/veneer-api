# Interface: HistorySwitchedEvent

Defined in: [index.ts:8281](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L8281)

Emitted after `api.history.switchTo` changes the project's files to another branch.

## Extends

- [`VeneerEvent`](VeneerEvent.md)

## Properties

### type

> `readonly` **type**: `"history:switched"`

Defined in: [index.ts:8282](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L8282)

#### Overrides

[`VeneerEvent`](VeneerEvent.md).[`type`](VeneerEvent.md#type)

***

### branch

> `readonly` **branch**: `string`

Defined in: [index.ts:8283](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L8283)
