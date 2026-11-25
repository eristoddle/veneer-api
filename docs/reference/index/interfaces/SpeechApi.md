# Interface: SpeechApi

Defined in: [index.ts:5845](https://github.com/eristoddle/veneer/blob/5b2c11759af2cfb743730e3eed6a31f2f17a3bf8/packages/api/src/index.ts#L5845)

Speech to text (Epic 50). The plugin never sees audio, the model, or the device. Added in 0.67.0.

## Methods

### status()

> **status**(): `Promise`\<[`SpeechStatus`](../type-aliases/SpeechStatus.md)\>

Defined in: [index.ts:5857](https://github.com/eristoddle/veneer/blob/5b2c11759af2cfb743730e3eed6a31f2f17a3bf8/packages/api/src/index.ts#L5857)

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

Defined in: [index.ts:5869](https://github.com/eristoddle/veneer/blob/5b2c11759af2cfb743730e3eed6a31f2f17a3bf8/packages/api/src/index.ts#L5869)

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

Defined in: [index.ts:5885](https://github.com/eristoddle/veneer/blob/5b2c11759af2cfb743730e3eed6a31f2f17a3bf8/packages/api/src/index.ts#L5885)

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

Defined in: [index.ts:5897](https://github.com/eristoddle/veneer/blob/5b2c11759af2cfb743730e3eed6a31f2f17a3bf8/packages/api/src/index.ts#L5897)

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

Defined in: [index.ts:5909](https://github.com/eristoddle/veneer/blob/5b2c11759af2cfb743730e3eed6a31f2f17a3bf8/packages/api/src/index.ts#L5909)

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
