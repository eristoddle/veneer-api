# Function: speakingSeconds()

> **speakingSeconds**(`words`, `wpm?`): `number`

Defined in: [index.ts:10254](https://github.com/eristoddle/veneer/blob/0389e4afce2718c345f93c7ecf099f3608032e30/packages/api/src/index.ts#L10254)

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
