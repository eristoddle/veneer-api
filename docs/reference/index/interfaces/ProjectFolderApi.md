# Interface: ProjectFolderApi

Defined in: [index.ts:7575](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L7575)

A folder the plugin owns under `.veneer/<name>/` in the open project (its manifest's
`projectFolder`): JSON files at relative paths that may hold `/`, written atomically, so they
sync and go into history with the manuscript. Use it where `api.projectData`'s flat keys are
not enough, such as one file of notes per document at the document's own path. A path ends in
`.json`, has no empty, `.`, or `..` part, and stays inside the folder. A loose file has no
project: every call rejects `projectFolder/no-project`. Added in 0.103.0.

## Methods

### read()

> **read**(`path`): `Promise`\<`unknown`\>

Defined in: [index.ts:7585](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L7585)

The value at `path`, or null when none is stored.

#### Parameters

##### path

`string`

#### Returns

`Promise`\<`unknown`\>

#### Example

```ts
const notes = ((await api.projectFolder.read('chapters/one.md.json')) ?? []) as unknown[]
console.log(notes.length, 'notes')
```

***

### write()

> **write**(`path`, `value`): `Promise`\<`void`\>

Defined in: [index.ts:7595](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L7595)

Stores `value` at `path`, replacing the old one and making the folders it needs. A value is
at most 1 MB serialized and the folder at most 20 MB, else `projectFolder/too-large`.

#### Parameters

##### path

`string`

##### value

`unknown`

#### Returns

`Promise`\<`void`\>

#### Example

```ts
await api.projectFolder.write('chapters/one.md.json', [{ id: 'a1', text: 'check this' }])
```

***

### delete()

> **delete**(`path`): `Promise`\<`void`\>

Defined in: [index.ts:7604](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L7604)

Removes the file at `path` (and any folder left empty); one that isn't there is ignored.

#### Parameters

##### path

`string`

#### Returns

`Promise`\<`void`\>

#### Example

```ts
await api.projectFolder.delete('chapters/one.md.json')
```

***

### move()

> **move**(`from`, `to`): `Promise`\<`boolean`\>

Defined in: [index.ts:7615](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L7615)

Moves one file, or a whole subfolder when both paths name a folder (no `.json` ending), to a
new path. Resolves false when nothing was at `from`; rejects when something is at `to`.

#### Parameters

##### from

`string`

##### to

`string`

#### Returns

`Promise`\<`boolean`\>

#### Example

```ts
const moved = await api.projectFolder.move('chapters/one.md.json', 'chapters/first.md.json')
console.log(moved ? 'moved' : 'nothing to move')
```

***

### list()

> **list**(`prefix?`): `Promise`\<`string`[]\>

Defined in: [index.ts:7624](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L7624)

Every file path in the folder, sorted, optionally only those starting with `prefix`.

#### Parameters

##### prefix?

`string`

#### Returns

`Promise`\<`string`[]\>

#### Example

```ts
for (const path of await api.projectFolder.list('chapters/')) console.log(path)
```
