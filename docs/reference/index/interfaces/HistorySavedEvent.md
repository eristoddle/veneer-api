# Interface: HistorySavedEvent

Defined in: index.ts:7925

Emitted after Veneer makes a commit for any plugin (`save`, `merge`, `commitOn`), to every
plugin, so a history panel can refresh whoever made it.

## Extends

- [`VeneerEvent`](VeneerEvent.md)

## Properties

### type

> `readonly` **type**: `"history:saved"`

Defined in: index.ts:7926

#### Overrides

[`VeneerEvent`](VeneerEvent.md).[`type`](VeneerEvent.md#type)

***

### commit

> `readonly` **commit**: [`HistoryCommit`](HistoryCommit.md)

Defined in: index.ts:7927
