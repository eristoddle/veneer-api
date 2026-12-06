# Function: formatDatePattern()

> **formatDatePattern**(`format`, `date`): `string`

Defined in: [index.ts:1511](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L1511)

Writes `date` in a moment-style `format` (what Obsidian's daily notes use), in English. The
tokens are `YYYY`, `YY`, `MMMM` (November), `MMM` (Nov), `MM`, `M`, `DD`, `D`, `dddd`
(Monday), `ddd` (Mon), `HH`, and `mm`; text in `[square brackets]` is written as it is, and
every other character is literal. A pure function; it never throws. Added in 0.55.0.

## Parameters

### format

`string`

### date

`Date`

## Returns

`string`

## Example

```ts
const day = formatDatePattern('dddd, MMMM D, YYYY', new Date(2026, 10, 3))
console.log(day) // 'Tuesday, November 3, 2026'
```
