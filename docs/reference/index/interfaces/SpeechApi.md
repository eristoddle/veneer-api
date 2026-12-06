# Interface: SpeechApi

Defined in: [index.ts:6252](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L6252)

Speech to text (Epic 50). The plugin never sees audio, the model, or the device. Added in 0.67.0.

## Methods

### status()

> **status**(): `Promise`\<[`SpeechStatus`](../type-aliases/SpeechStatus.md)\>

Defined in: [index.ts:6264](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L6264)

Whether speech can run now: `ready`, `needs-model` (the first `listen` downloads the model
after asking the writer), or `unavailable` (no speech build for this computer). Rejects
`plugin/undeclared-contribution` when the manifest has no `speech`. Added in 0.67.0.

#### Returns

`Promise`\<[`SpeechStatus`](../type-aliases/SpeechStatus.md)\>

#### Example

```ts
const status = await api.speech.status()
if (status === 'unavailable') api.notify({ message: 'Speech is not available on this computer.' })
```

***

### listen()

> **listen**(`options?`): `Promise`\<[`SpeechResult`](SpeechResult.md) \| `null`\>

Defined in: [index.ts:6276](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L6276)

Listens once. The kernel asks for the model and the microphone if needed, draws the listening
chip, and resolves with the words when the writer finishes, or `null` when the writer (or
`options.signal`) cancels. Rejects with a code from `SPEECH_ERROR`. Added in 0.67.0.

#### Parameters

##### options?

[`SpeechListenOptions`](SpeechListenOptions.md)

#### Returns

`Promise`\<[`SpeechResult`](SpeechResult.md) \| `null`\>

#### Example

```ts
const heard = await api.speech.listen()
if (heard !== null && heard.text !== '') await api.editor.edit({ from: 0, to: 0, text: heard.text })
```

***

### read()

> **read**(`options`): `Promise`\<[`SpeechReadHandle`](SpeechReadHandle.md) \| `null`\>

Defined in: [index.ts:6292](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L6292)

Reads the open document aloud from the writer's caret to the end, or only the selection. The
kernel draws the highlight and the small player, speaks with the writer's reading voice, and
follows edits as they type. The plugin gets a handle and a status, never the audio or the
sentences. A reading voice that sends text to another service asks the writer first (FR-18);
the plugin cannot skip that question, and a "no" resolves `null`. Resolves `null` too when
there was nothing to read, so `null` means only that nothing is being read. Starting a read stops one already under way. Needs the manifest's
`speech.reads`; otherwise rejects `plugin/undeclared-contribution`. Added in 0.79.0.

#### Parameters

##### options

[`SpeechReadOptions`](SpeechReadOptions.md)

#### Returns

`Promise`\<[`SpeechReadHandle`](SpeechReadHandle.md) \| `null`\>

#### Example

```ts
const read = await api.speech.read({ from: 'caret' })
if (read === null) api.notify({ message: 'Nothing is being read.' })
```

***

### readStatus()

> **readStatus**(): `Promise`\<[`SpeechReadStatus`](SpeechReadStatus.md)\>

Defined in: [index.ts:6304](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L6304)

Whether a read is under way, paused, or none, and its speed. It answers for any read in the
window, including one the writer started another way. Needs the manifest's `speech.reads`.
Added in 0.79.0.

#### Returns

`Promise`\<[`SpeechReadStatus`](SpeechReadStatus.md)\>

#### Example

```ts
const status = await api.speech.readStatus()
if (status.state === 'idle') await api.speech.read({ from: 'caret' })
```

***

### onReadChanged()

> **onReadChanged**(`handler`): [`Disposable`](Disposable.md)

Defined in: [index.ts:6316](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L6316)

Calls `handler` whenever the read changes between idle, reading, and paused, or its speed
changes. Dispose it to stop. Needs the manifest's `speech.reads`. Added in 0.79.0.

#### Parameters

##### handler

(`status`) => `void`

#### Returns

[`Disposable`](Disposable.md)

#### Example

```ts
api.speech.onReadChanged((status) => {
  if (status.state === 'idle') api.notify({ message: 'Finished reading.' })
})
```

***

### pronunciations()

> **pronunciations**(): `Promise`\<`Record`\<`string`, `string`\>\>

Defined in: [index.ts:6329](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L6329)

The words the writer taught the read-aloud voice in the open project, each with what it
sounds like in plain spelling: `{ siobhan: 'shi vawn' }`. Keys are lowercase. Empty when no
folder is open. The list lives in the project's `.veneer/pronunciations.json`. Needs the
manifest's `speech.reads`. Added in 0.89.0.

#### Returns

`Promise`\<`Record`\<`string`, `string`\>\>

#### Example

```ts
const taught = await api.speech.pronunciations()
const known = 'siobhan' in taught
```

***

### setPronunciation()

> **setPronunciation**(`word`, `soundsLike`): `Promise`\<`void`\>

Defined in: [index.ts:6344](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L6344)

Teaches the voice how to say `word` in the open project: `soundsLike` is plain spelling such
as `shi vawn`, which the voice looks up word by word. Pass `null` to take the word off the
list. The next read picks it up; a read under way is not changed. Rejects `speech/bad-word`
when `word` is not a single word of letters (and inner apostrophes) up to 40 characters, or
`soundsLike` is not plain words up to 60 characters, and `project/no-project` when no folder
is open. Needs the manifest's `speech.reads`. Added in 0.89.0.

#### Parameters

##### word

`string`

##### soundsLike

`string` \| `null`

#### Returns

`Promise`\<`void`\>

#### Example

```ts
await api.speech.setPronunciation('Siobhan', 'shi vawn')
await api.speech.setPronunciation('Nguyen', null)
```

***

### sayOnce()

> **sayOnce**(`text`): `Promise`\<`void`\>

Defined in: [index.ts:6355](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L6355)

Says a short phrase (at most 100 characters) once with the writer's current reading voice, so
a form can offer a Play button. It does nothing while a read is under way. Needs the
manifest's `speech.reads`. Added in 0.89.0.

#### Parameters

##### text

`string`

#### Returns

`Promise`\<`void`\>

#### Example

```ts
await api.speech.sayOnce('shi vawn')
```
