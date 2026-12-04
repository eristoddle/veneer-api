# Interface: FakeProject

Defined in: [testing.ts:233](https://github.com/eristoddle/veneer/blob/5c42338ee75b8d7cedccc6e8a2ed9f138e18252a/packages/api/src/testing.ts#L233)

One project in the fake's list (`FakeHostOptions.projects`): a folder name, its type, the
files a summary may read (text by relative path), and the writer's own group and color.

## Properties

### name

> **name**: `string`

Defined in: [testing.ts:234](https://github.com/eristoddle/veneer/blob/5c42338ee75b8d7cedccc6e8a2ed9f138e18252a/packages/api/src/testing.ts#L234)

***

### type?

> `optional` **type?**: `string` \| `null`

Defined in: [testing.ts:235](https://github.com/eristoddle/veneer/blob/5c42338ee75b8d7cedccc6e8a2ed9f138e18252a/packages/api/src/testing.ts#L235)

***

### files?

> `optional` **files?**: `Record`\<`string`, `string`\>

Defined in: [testing.ts:236](https://github.com/eristoddle/veneer/blob/5c42338ee75b8d7cedccc6e8a2ed9f138e18252a/packages/api/src/testing.ts#L236)

***

### group?

> `optional` **group?**: `string`

Defined in: [testing.ts:237](https://github.com/eristoddle/veneer/blob/5c42338ee75b8d7cedccc6e8a2ed9f138e18252a/packages/api/src/testing.ts#L237)

***

### color?

> `optional` **color?**: `number`

Defined in: [testing.ts:238](https://github.com/eristoddle/veneer/blob/5c42338ee75b8d7cedccc6e8a2ed9f138e18252a/packages/api/src/testing.ts#L238)

***

### current?

> `optional` **current?**: `boolean`

Defined in: [testing.ts:240](https://github.com/eristoddle/veneer/blob/5c42338ee75b8d7cedccc6e8a2ed9f138e18252a/packages/api/src/testing.ts#L240)

True for the project open in the fake's window.

***

### missing?

> `optional` **missing?**: `boolean`

Defined in: [testing.ts:242](https://github.com/eristoddle/veneer/blob/5c42338ee75b8d7cedccc6e8a2ed9f138e18252a/packages/api/src/testing.ts#L242)

True for a folder that is gone.
