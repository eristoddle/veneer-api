# Function: speakingSeconds()

> **speakingSeconds**(`words`, `wpm?`): `number`

Defined in: [index.ts:10620](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L10620)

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
