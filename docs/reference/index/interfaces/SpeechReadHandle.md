# Interface: SpeechReadHandle

Defined in: [index.ts:6230](https://github.com/eristoddle/veneer/blob/c6b7b8000559bd98d7da1a88cba5a9380b8b3a36/packages/api/src/index.ts#L6230)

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

Defined in: [index.ts:6244](https://github.com/eristoddle/veneer/blob/c6b7b8000559bd98d7da1a88cba5a9380b8b3a36/packages/api/src/index.ts#L6244)

Resolves when this read ends, by finishing, `stop`, or being replaced. Never rejects.

## Methods

### stop()

> **stop**(): `void`

Defined in: [index.ts:6232](https://github.com/eristoddle/veneer/blob/c6b7b8000559bd98d7da1a88cba5a9380b8b3a36/packages/api/src/index.ts#L6232)

Ends the read.

#### Returns

`void`

***

### pause()

> **pause**(): `void`

Defined in: [index.ts:6234](https://github.com/eristoddle/veneer/blob/c6b7b8000559bd98d7da1a88cba5a9380b8b3a36/packages/api/src/index.ts#L6234)

Pauses where it is.

#### Returns

`void`

***

### resume()

> **resume**(): `void`

Defined in: [index.ts:6236](https://github.com/eristoddle/veneer/blob/c6b7b8000559bd98d7da1a88cba5a9380b8b3a36/packages/api/src/index.ts#L6236)

Carries on after a pause.

#### Returns

`void`

***

### back()

> **back**(): `void`

Defined in: [index.ts:6238](https://github.com/eristoddle/veneer/blob/c6b7b8000559bd98d7da1a88cba5a9380b8b3a36/packages/api/src/index.ts#L6238)

Goes back one sentence.

#### Returns

`void`

***

### forward()

> **forward**(): `void`

Defined in: [index.ts:6240](https://github.com/eristoddle/veneer/blob/c6b7b8000559bd98d7da1a88cba5a9380b8b3a36/packages/api/src/index.ts#L6240)

Skips to the next sentence.

#### Returns

`void`

***

### setSpeed()

> **setSpeed**(`speed`): `void`

Defined in: [index.ts:6242](https://github.com/eristoddle/veneer/blob/c6b7b8000559bd98d7da1a88cba5a9380b8b3a36/packages/api/src/index.ts#L6242)

Sets the playback speed (0.5 to 2; the kernel keeps it in range).

#### Parameters

##### speed

`number`

#### Returns

`void`
