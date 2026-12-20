# Function: formatDuration()

> **formatDuration**(`seconds`): `string`

Defined in: [index.ts:10320](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L10320)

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
