# Interface: VeneerEvent

Defined in: [index.ts:98](https://github.com/eristoddle/veneer/blob/00df7b93cc88969976d9df948b66c3d29861c289/packages/api/src/index.ts#L98)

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

Defined in: [index.ts:99](https://github.com/eristoddle/veneer/blob/00df7b93cc88969976d9df948b66c3d29861c289/packages/api/src/index.ts#L99)
