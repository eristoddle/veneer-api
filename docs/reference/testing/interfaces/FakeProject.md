# Interface: FakeProject

Defined in: [testing.ts:228](https://github.com/eristoddle/veneer/blob/c6b7b8000559bd98d7da1a88cba5a9380b8b3a36/packages/api/src/testing.ts#L228)

One project in the fake's list (`FakeHostOptions.projects`): a folder name, its type, the
files a summary may read (text by relative path), and the writer's own group and color.

## Properties

### name

> **name**: `string`

Defined in: [testing.ts:229](https://github.com/eristoddle/veneer/blob/c6b7b8000559bd98d7da1a88cba5a9380b8b3a36/packages/api/src/testing.ts#L229)

***

### type?

> `optional` **type?**: `string` \| `null`

Defined in: [testing.ts:230](https://github.com/eristoddle/veneer/blob/c6b7b8000559bd98d7da1a88cba5a9380b8b3a36/packages/api/src/testing.ts#L230)

***

### files?

> `optional` **files?**: `Record`\<`string`, `string`\>

Defined in: [testing.ts:231](https://github.com/eristoddle/veneer/blob/c6b7b8000559bd98d7da1a88cba5a9380b8b3a36/packages/api/src/testing.ts#L231)

***

### group?

> `optional` **group?**: `string`

Defined in: [testing.ts:232](https://github.com/eristoddle/veneer/blob/c6b7b8000559bd98d7da1a88cba5a9380b8b3a36/packages/api/src/testing.ts#L232)

***

### color?

> `optional` **color?**: `number`

Defined in: [testing.ts:233](https://github.com/eristoddle/veneer/blob/c6b7b8000559bd98d7da1a88cba5a9380b8b3a36/packages/api/src/testing.ts#L233)

***

### current?

> `optional` **current?**: `boolean`

Defined in: [testing.ts:235](https://github.com/eristoddle/veneer/blob/c6b7b8000559bd98d7da1a88cba5a9380b8b3a36/packages/api/src/testing.ts#L235)

True for the project open in the fake's window.

***

### missing?

> `optional` **missing?**: `boolean`

Defined in: [testing.ts:237](https://github.com/eristoddle/veneer/blob/c6b7b8000559bd98d7da1a88cba5a9380b8b3a36/packages/api/src/testing.ts#L237)

True for a folder that is gone.
