# Interface: HistorySwitchedEvent

Defined in: [index.ts:8397](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L8397)

Emitted after `api.history.switchTo` changes the project's files to another branch.

## Extends

- [`VeneerEvent`](VeneerEvent.md)

## Properties

### type

> `readonly` **type**: `"history:switched"`

Defined in: [index.ts:8398](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L8398)

#### Overrides

[`VeneerEvent`](VeneerEvent.md).[`type`](VeneerEvent.md#type)

***

### branch

> `readonly` **branch**: `string`

Defined in: [index.ts:8399](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L8399)
