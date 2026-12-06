# Function: isVeneerError()

> **isVeneerError**(`value`): `value is VeneerError`

Defined in: [index.ts:84](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L84)

Tells whether a caught value is a `VeneerError`, so its `code` can be read safely.

## Parameters

### value

`unknown`

## Returns

`value is VeneerError`

## Example

```ts
try {
  await api.vault.read('missing.md')
} catch (err) {
  if (isVeneerError(err) && err.code === 'vault/read-failed') console.log('No such file')
}
```
