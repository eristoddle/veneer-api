# Interface: FakeProject

Defined in: [testing.ts:226](https://github.com/eristoddle/veneer/blob/058f75cca8ca9435ba2615f5a23659d965a67a2b/packages/api/src/testing.ts#L226)

One project in the fake's list (`FakeHostOptions.projects`): a folder name, its type, the
files a summary may read (text by relative path), and the writer's own group and color.

## Properties

### name

> **name**: `string`

Defined in: [testing.ts:227](https://github.com/eristoddle/veneer/blob/058f75cca8ca9435ba2615f5a23659d965a67a2b/packages/api/src/testing.ts#L227)

***

### type?

> `optional` **type?**: `string` \| `null`

Defined in: [testing.ts:228](https://github.com/eristoddle/veneer/blob/058f75cca8ca9435ba2615f5a23659d965a67a2b/packages/api/src/testing.ts#L228)

***

### files?

> `optional` **files?**: `Record`\<`string`, `string`\>

Defined in: [testing.ts:229](https://github.com/eristoddle/veneer/blob/058f75cca8ca9435ba2615f5a23659d965a67a2b/packages/api/src/testing.ts#L229)

***

### group?

> `optional` **group?**: `string`

Defined in: [testing.ts:230](https://github.com/eristoddle/veneer/blob/058f75cca8ca9435ba2615f5a23659d965a67a2b/packages/api/src/testing.ts#L230)

***

### color?

> `optional` **color?**: `number`

Defined in: [testing.ts:231](https://github.com/eristoddle/veneer/blob/058f75cca8ca9435ba2615f5a23659d965a67a2b/packages/api/src/testing.ts#L231)

***

### current?

> `optional` **current?**: `boolean`

Defined in: [testing.ts:233](https://github.com/eristoddle/veneer/blob/058f75cca8ca9435ba2615f5a23659d965a67a2b/packages/api/src/testing.ts#L233)

True for the project open in the fake's window.

***

### missing?

> `optional` **missing?**: `boolean`

Defined in: [testing.ts:235](https://github.com/eristoddle/veneer/blob/058f75cca8ca9435ba2615f5a23659d965a67a2b/packages/api/src/testing.ts#L235)

True for a folder that is gone.
