# Interface: CompileSource

Defined in: [index.ts:825](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/index.ts#L825)

What `joinDocuments` reads: the same three calls `api.vault` has. Added in 0.71.0.

## Methods

### list()

> **list**(): `Promise`\<[`VaultEntry`](VaultEntry.md)[]\>

Defined in: [index.ts:826](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/index.ts#L826)

#### Returns

`Promise`\<[`VaultEntry`](VaultEntry.md)[]\>

***

### order()

> **order**(`folder`): `Promise`\<`string`[]\>

Defined in: [index.ts:827](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/index.ts#L827)

#### Parameters

##### folder

`string`

#### Returns

`Promise`\<`string`[]\>

***

### read()

> **read**(`path`): `Promise`\<`string`\>

Defined in: [index.ts:828](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/index.ts#L828)

#### Parameters

##### path

`string`

#### Returns

`Promise`\<`string`\>
