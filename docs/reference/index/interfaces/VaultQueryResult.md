# Interface: VaultQueryResult

Defined in: [index.ts:354](https://github.com/eristoddle/veneer/blob/70a8e18716dd7e709f48755ee9655073d48a1a29/packages/api/src/index.ts#L354)

`api.vault.query`'s answer.

## Properties

### results

> **results**: [`VaultQueryEntry`](VaultQueryEntry.md)[]

Defined in: [index.ts:356](https://github.com/eristoddle/veneer/blob/70a8e18716dd7e709f48755ee9655073d48a1a29/packages/api/src/index.ts#L356)

Matching documents sorted by path.

***

### truncated

> **truncated**: `boolean`

Defined in: [index.ts:358](https://github.com/eristoddle/veneer/blob/70a8e18716dd7e709f48755ee9655073d48a1a29/packages/api/src/index.ts#L358)

True when more matched than were returned.
