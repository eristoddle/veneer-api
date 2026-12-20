# Function: speakingSeconds()

> **speakingSeconds**(`words`, `wpm?`): `number`

Defined in: [index.ts:10306](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L10306)

Seconds to say `words` aloud. The default, 150 words a minute, is the middle of the 130 to 170
a minute that audiobook narration and conference talks settle at. A speed that is not a
positive number falls back to the default. Whole seconds.

## Parameters

### words

`number`

### wpm?

`number` = `150`

## Returns

`number`

## Example

```ts
console.log(speakingSeconds(1500)) // 600
```
