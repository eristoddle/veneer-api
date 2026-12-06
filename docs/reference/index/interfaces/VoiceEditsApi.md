# Interface: VoiceEditsApi

Defined in: [index.ts:6896](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/index.ts#L6896)

The edits the writer made to text a model wrote in one voice, kept in the open project
(Epic 112, 0.97.0). Only the kernel writes them; a plugin reads the ones for the voice id it
asks about and never sees another voice's. Needs `"needs": ["voiceEdits"]` in the manifest.
The text is the writer's document text: do not log it.

## Methods

### count()

> **count**(`voiceId`, `since?`): `Promise`\<`number`\>

Defined in: [index.ts:6905](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/index.ts#L6905)

How many edits are kept for `voiceId`, optionally only those kept after `since`.

#### Parameters

##### voiceId

`string`

##### since?

`number`

#### Returns

`Promise`\<`number`\>

#### Example

```ts
const kept = await api.voiceEdits.count('plain-voice')
if (kept >= 5) console.log(`${kept} edits to learn from`)
```

***

### list()

> **list**(`voiceId`, `options?`): `Promise`\<[`VoiceEdit`](VoiceEdit.md)[]\>

Defined in: [index.ts:6914](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/index.ts#L6914)

The edits kept for `voiceId`, newest first.

#### Parameters

##### voiceId

`string`

##### options?

[`VoiceEditsListOptions`](VoiceEditsListOptions.md)

#### Returns

`Promise`\<[`VoiceEdit`](VoiceEdit.md)[]\>

#### Example

```ts
const edits = await api.voiceEdits.list('plain-voice', { limit: 20 })
const shortened = edits.filter((e) => e.after.length < e.before.length).length
```
