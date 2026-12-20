# Interface: SpeechReadHandle

Defined in: [index.ts:6499](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L6499)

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

Defined in: [index.ts:6513](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L6513)

Resolves when this read ends, by finishing, `stop`, or being replaced. Never rejects.

## Methods

### stop()

> **stop**(): `void`

Defined in: [index.ts:6501](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L6501)

Ends the read.

#### Returns

`void`

***

### pause()

> **pause**(): `void`

Defined in: [index.ts:6503](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L6503)

Pauses where it is.

#### Returns

`void`

***

### resume()

> **resume**(): `void`

Defined in: [index.ts:6505](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L6505)

Carries on after a pause.

#### Returns

`void`

***

### back()

> **back**(): `void`

Defined in: [index.ts:6507](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L6507)

Goes back one sentence.

#### Returns

`void`

***

### forward()

> **forward**(): `void`

Defined in: [index.ts:6509](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L6509)

Skips to the next sentence.

#### Returns

`void`

***

### setSpeed()

> **setSpeed**(`speed`): `void`

Defined in: [index.ts:6511](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L6511)

Sets the playback speed (0.5 to 2; the kernel keeps it in range).

#### Parameters

##### speed

`number`

#### Returns

`void`
