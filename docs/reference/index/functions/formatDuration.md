# Function: formatDuration()

> **formatDuration**(`seconds`): `string`

Defined in: [index.ts:10480](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L10480)

A time for a writer to read: "Under a minute", "4 min", "1 h 12 min", "2 h". Minutes are
rounded; anything under 30 seconds is "Under a minute".

## Parameters

### seconds

`number`

## Returns

`string`

## Example

```ts
console.log(formatDuration(25), formatDuration(240), formatDuration(4320)) // Under a minute 4 min 1 h 12 min
```
