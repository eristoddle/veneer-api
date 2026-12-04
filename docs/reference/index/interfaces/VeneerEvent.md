# Interface: VeneerEvent

Defined in: [index.ts:98](https://github.com/eristoddle/veneer/blob/5c42338ee75b8d7cedccc6e8a2ed9f138e18252a/packages/api/src/index.ts#L98)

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

Defined in: [index.ts:99](https://github.com/eristoddle/veneer/blob/5c42338ee75b8d7cedccc6e8a2ed9f138e18252a/packages/api/src/index.ts#L99)
