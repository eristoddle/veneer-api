# Function: veneerError()

> **veneerError**(`code`, `message`, `pluginId?`): [`VeneerError`](../interfaces/VeneerError.md)

Defined in: [index.ts:68](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L68)

Makes the error every part of Veneer rejects with: a `code` such as `my-plugin/no-notes`, a plain message, and optionally the plugin it concerns.

## Parameters

### code

`string`

### message

`string`

### pluginId?

`string`

## Returns

[`VeneerError`](../interfaces/VeneerError.md)

## Example

```ts
throw veneerError('my-plugin/no-notes', 'There are no notes to export.', 'my-plugin')
```
