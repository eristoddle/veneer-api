# Interface: SpeechReadHandle

Defined in: index.ts:6212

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

Defined in: index.ts:6226

Resolves when this read ends, by finishing, `stop`, or being replaced. Never rejects.

## Methods

### stop()

> **stop**(): `void`

Defined in: index.ts:6214

Ends the read.

#### Returns

`void`

***

### pause()

> **pause**(): `void`

Defined in: index.ts:6216

Pauses where it is.

#### Returns

`void`

***

### resume()

> **resume**(): `void`

Defined in: index.ts:6218

Carries on after a pause.

#### Returns

`void`

***

### back()

> **back**(): `void`

Defined in: index.ts:6220

Goes back one sentence.

#### Returns

`void`

***

### forward()

> **forward**(): `void`

Defined in: index.ts:6222

Skips to the next sentence.

#### Returns

`void`

***

### setSpeed()

> **setSpeed**(`speed`): `void`

Defined in: index.ts:6224

Sets the playback speed (0.5 to 2; the kernel keeps it in range).

#### Parameters

##### speed

`number`

#### Returns

`void`
