# Interface: CompileSource

Defined in: [index.ts:825](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L825)

What `joinDocuments` reads: the same three calls `api.vault` has. Added in 0.71.0.

## Methods

### list()

> **list**(): `Promise`\<[`VaultEntry`](VaultEntry.md)[]\>

Defined in: [index.ts:826](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L826)

#### Returns

`Promise`\<[`VaultEntry`](VaultEntry.md)[]\>

***

### order()

> **order**(`folder`): `Promise`\<`string`[]\>

Defined in: [index.ts:827](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L827)

#### Parameters

##### folder

`string`

#### Returns

`Promise`\<`string`[]\>

***

### read()

> **read**(`path`): `Promise`\<`string`\>

Defined in: [index.ts:828](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L828)

#### Parameters

##### path

`string`

#### Returns

`Promise`\<`string`\>
