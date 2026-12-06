# Interface: FakeProject

Defined in: [testing.ts:242](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/testing.ts#L242)

One project in the fake's list (`FakeHostOptions.projects`): a folder name, its type, the
files a summary may read (text by relative path), and the writer's own group and color.

## Properties

### name

> **name**: `string`

Defined in: [testing.ts:243](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/testing.ts#L243)

***

### folderName?

> `optional` **folderName?**: `string`

Defined in: [testing.ts:245](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/testing.ts#L245)

The folder name the fake reports as `folderName`; the name when left out.

***

### type?

> `optional` **type?**: `string` \| `null`

Defined in: [testing.ts:246](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/testing.ts#L246)

***

### files?

> `optional` **files?**: `Record`\<`string`, `string`\>

Defined in: [testing.ts:247](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/testing.ts#L247)

***

### group?

> `optional` **group?**: `string`

Defined in: [testing.ts:248](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/testing.ts#L248)

***

### color?

> `optional` **color?**: `number`

Defined in: [testing.ts:249](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/testing.ts#L249)

***

### current?

> `optional` **current?**: `boolean`

Defined in: [testing.ts:251](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/testing.ts#L251)

True for the project open in the fake's window.

***

### missing?

> `optional` **missing?**: `boolean`

Defined in: [testing.ts:253](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/testing.ts#L253)

True for a folder that is gone.
