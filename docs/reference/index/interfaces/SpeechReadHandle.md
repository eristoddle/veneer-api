# Interface: SpeechReadHandle

Defined in: [index.ts:6365](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L6365)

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

Defined in: [index.ts:6379](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L6379)

Resolves when this read ends, by finishing, `stop`, or being replaced. Never rejects.

## Methods

### stop()

> **stop**(): `void`

Defined in: [index.ts:6367](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L6367)

Ends the read.

#### Returns

`void`

***

### pause()

> **pause**(): `void`

Defined in: [index.ts:6369](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L6369)

Pauses where it is.

#### Returns

`void`

***

### resume()

> **resume**(): `void`

Defined in: [index.ts:6371](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L6371)

Carries on after a pause.

#### Returns

`void`

***

### back()

> **back**(): `void`

Defined in: [index.ts:6373](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L6373)

Goes back one sentence.

#### Returns

`void`

***

### forward()

> **forward**(): `void`

Defined in: [index.ts:6375](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L6375)

Skips to the next sentence.

#### Returns

`void`

***

### setSpeed()

> **setSpeed**(`speed`): `void`

Defined in: [index.ts:6377](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L6377)

Sets the playback speed (0.5 to 2; the kernel keeps it in range).

#### Parameters

##### speed

`number`

#### Returns

`void`
