# Function: speakingSeconds()

> **speakingSeconds**(`words`, `wpm?`): `number`

Defined in: [index.ts:10483](https://github.com/eristoddle/veneer/blob/eda187db598e1daebce509a56621e66c8fdb0ff3/packages/api/src/index.ts#L10483)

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
