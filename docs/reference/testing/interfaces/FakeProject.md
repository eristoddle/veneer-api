# Interface: FakeProject

Defined in: [testing.ts:239](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/testing.ts#L239)

One project in the fake's list (`FakeHostOptions.projects`): a folder name, its type, the
files a summary may read (text by relative path), and the writer's own group and color.

## Properties

### name

> **name**: `string`

Defined in: [testing.ts:240](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/testing.ts#L240)

***

### folderName?

> `optional` **folderName?**: `string`

Defined in: [testing.ts:242](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/testing.ts#L242)

The folder name the fake reports as `folderName`; the name when left out.

***

### type?

> `optional` **type?**: `string` \| `null`

Defined in: [testing.ts:243](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/testing.ts#L243)

***

### files?

> `optional` **files?**: `Record`\<`string`, `string`\>

Defined in: [testing.ts:244](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/testing.ts#L244)

***

### group?

> `optional` **group?**: `string`

Defined in: [testing.ts:245](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/testing.ts#L245)

***

### color?

> `optional` **color?**: `number`

Defined in: [testing.ts:246](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/testing.ts#L246)

***

### current?

> `optional` **current?**: `boolean`

Defined in: [testing.ts:248](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/testing.ts#L248)

True for the project open in the fake's window.

***

### missing?

> `optional` **missing?**: `boolean`

Defined in: [testing.ts:250](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/testing.ts#L250)

True for a folder that is gone.
