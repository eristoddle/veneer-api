# Interface: SpeechReadHandle

Defined in: [index.ts:5946](https://github.com/eristoddle/veneer/blob/42e0723fe7fc96eea17b5d4a8f7aa08fc20b99c1/packages/api/src/index.ts#L5946)

Controls the read `api.speech.read` started. Once that read has ended, or another read has taken
its place, every method does nothing. Added in 0.79.0.

## Example

```ts
const read = await api.speech.read({ from: 'selection' })
read?.setSpeed(1.25)
```

## Properties

### ended

> `readonly` **ended**: `Promise`\<`void`\>

Defined in: [index.ts:5960](https://github.com/eristoddle/veneer/blob/42e0723fe7fc96eea17b5d4a8f7aa08fc20b99c1/packages/api/src/index.ts#L5960)

Resolves when this read ends, by finishing, `stop`, or being replaced. Never rejects.

## Methods

### stop()

> **stop**(): `void`

Defined in: [index.ts:5948](https://github.com/eristoddle/veneer/blob/42e0723fe7fc96eea17b5d4a8f7aa08fc20b99c1/packages/api/src/index.ts#L5948)

Ends the read.

#### Returns

`void`

***

### pause()

> **pause**(): `void`

Defined in: [index.ts:5950](https://github.com/eristoddle/veneer/blob/42e0723fe7fc96eea17b5d4a8f7aa08fc20b99c1/packages/api/src/index.ts#L5950)

Pauses where it is.

#### Returns

`void`

***

### resume()

> **resume**(): `void`

Defined in: [index.ts:5952](https://github.com/eristoddle/veneer/blob/42e0723fe7fc96eea17b5d4a8f7aa08fc20b99c1/packages/api/src/index.ts#L5952)

Carries on after a pause.

#### Returns

`void`

***

### back()

> **back**(): `void`

Defined in: [index.ts:5954](https://github.com/eristoddle/veneer/blob/42e0723fe7fc96eea17b5d4a8f7aa08fc20b99c1/packages/api/src/index.ts#L5954)

Goes back one sentence.

#### Returns

`void`

***

### forward()

> **forward**(): `void`

Defined in: [index.ts:5956](https://github.com/eristoddle/veneer/blob/42e0723fe7fc96eea17b5d4a8f7aa08fc20b99c1/packages/api/src/index.ts#L5956)

Skips to the next sentence.

#### Returns

`void`

***

### setSpeed()

> **setSpeed**(`speed`): `void`

Defined in: [index.ts:5958](https://github.com/eristoddle/veneer/blob/42e0723fe7fc96eea17b5d4a8f7aa08fc20b99c1/packages/api/src/index.ts#L5958)

Sets the playback speed (0.5 to 2; the kernel keeps it in range).

#### Parameters

##### speed

`number`

#### Returns

`void`
