# Interface: VeneerEvent

Defined in: [index.ts:98](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L98)

Every event carries its name in `type`; payload fields sit beside it.

## Extended by

- [`VaultSavedEvent`](VaultSavedEvent.md)
- [`VaultChangedOutsideEvent`](VaultChangedOutsideEvent.md)
- [`ProjectSwitchedEvent`](ProjectSwitchedEvent.md)
- [`DocumentOpenedEvent`](DocumentOpenedEvent.md)
- [`PluginsChangedEvent`](PluginsChangedEvent.md)
- [`VaultCreatedEvent`](VaultCreatedEvent.md)
- [`VaultRenamedEvent`](VaultRenamedEvent.md)
- [`VaultOrderChangedEvent`](VaultOrderChangedEvent.md)
- [`VaultTrashedEvent`](VaultTrashedEvent.md)
- [`ProjectDataChangedEvent`](ProjectDataChangedEvent.md)
- [`HistorySwitchedEvent`](HistorySwitchedEvent.md)
- [`HistorySavedEvent`](HistorySavedEvent.md)

## Properties

### type

> `readonly` **type**: `` `${string}:${string}` ``

Defined in: [index.ts:99](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L99)
