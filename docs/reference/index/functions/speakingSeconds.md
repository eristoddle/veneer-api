# Function: speakingSeconds()

> **speakingSeconds**(`words`, `wpm?`): `number`

Defined in: [index.ts:10627](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L10627)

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
