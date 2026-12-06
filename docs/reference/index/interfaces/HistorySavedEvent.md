# Interface: HistorySavedEvent

Defined in: [index.ts:8312](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L8312)

Emitted after Veneer makes a commit for any plugin (`save`, `merge`, `commitOn`), to every
plugin, so a history panel can refresh whoever made it.

## Extends

- [`VeneerEvent`](VeneerEvent.md)

## Properties

### type

> `readonly` **type**: `"history:saved"`

Defined in: [index.ts:8313](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L8313)

#### Overrides

[`VeneerEvent`](VeneerEvent.md).[`type`](VeneerEvent.md#type)

***

### commit

> `readonly` **commit**: [`HistoryCommit`](HistoryCommit.md)

Defined in: [index.ts:8314](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L8314)
