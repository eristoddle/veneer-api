# Interface: SpeechReadHandle

Defined in: [index.ts:6241](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L6241)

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

Defined in: [index.ts:6255](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L6255)

Resolves when this read ends, by finishing, `stop`, or being replaced. Never rejects.

## Methods

### stop()

> **stop**(): `void`

Defined in: [index.ts:6243](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L6243)

Ends the read.

#### Returns

`void`

***

### pause()

> **pause**(): `void`

Defined in: [index.ts:6245](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L6245)

Pauses where it is.

#### Returns

`void`

***

### resume()

> **resume**(): `void`

Defined in: [index.ts:6247](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L6247)

Carries on after a pause.

#### Returns

`void`

***

### back()

> **back**(): `void`

Defined in: [index.ts:6249](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L6249)

Goes back one sentence.

#### Returns

`void`

***

### forward()

> **forward**(): `void`

Defined in: [index.ts:6251](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L6251)

Skips to the next sentence.

#### Returns

`void`

***

### setSpeed()

> **setSpeed**(`speed`): `void`

Defined in: [index.ts:6253](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L6253)

Sets the playback speed (0.5 to 2; the kernel keeps it in range).

#### Parameters

##### speed

`number`

#### Returns

`void`
