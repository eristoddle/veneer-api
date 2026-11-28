# Interface: CompileSource

Defined in: [index.ts:825](https://github.com/eristoddle/veneer/blob/c6b7b8000559bd98d7da1a88cba5a9380b8b3a36/packages/api/src/index.ts#L825)

What `joinDocuments` reads: the same three calls `api.vault` has. Added in 0.71.0.

## Methods

### list()

> **list**(): `Promise`\<[`VaultEntry`](VaultEntry.md)[]\>

Defined in: [index.ts:826](https://github.com/eristoddle/veneer/blob/c6b7b8000559bd98d7da1a88cba5a9380b8b3a36/packages/api/src/index.ts#L826)

#### Returns

`Promise`\<[`VaultEntry`](VaultEntry.md)[]\>

***

### order()

> **order**(`folder`): `Promise`\<`string`[]\>

Defined in: [index.ts:827](https://github.com/eristoddle/veneer/blob/c6b7b8000559bd98d7da1a88cba5a9380b8b3a36/packages/api/src/index.ts#L827)

#### Parameters

##### folder

`string`

#### Returns

`Promise`\<`string`[]\>

***

### read()

> **read**(`path`): `Promise`\<`string`\>

Defined in: [index.ts:828](https://github.com/eristoddle/veneer/blob/c6b7b8000559bd98d7da1a88cba5a9380b8b3a36/packages/api/src/index.ts#L828)

#### Parameters

##### path

`string`

#### Returns

`Promise`\<`string`\>
