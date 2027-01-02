# Function: formatDuration()

> **formatDuration**(`seconds`): `string`

Defined in: [index.ts:10641](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L10641)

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
