# Function: createFakeHost()

> **createFakeHost**(`manifest`, `entry`, `options?`): [`FakeHost`](../interfaces/FakeHost.md)

Defined in: [testing.ts:718](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/testing.ts#L718)

A fake host for unit-testing a plugin without the app: it loads the plugin's entry against in-memory text, files, settings, and a stubbed provider, and records what the plugin did.

## Parameters

### manifest

[`PluginManifest`](../../index/interfaces/PluginManifest.md)

### entry

[`PluginEntry`](../../index/interfaces/PluginEntry.md)

### options?

[`FakeHostOptions`](../interfaces/FakeHostOptions.md) = `{}`

## Returns

[`FakeHost`](../interfaces/FakeHost.md)

## Example

```ts
const fake = createFakeHost(manifest, {
  onload: (api) => {
    api.commands.handle('my-plugin:hi', () => 'hi')
  }
})
await fake.load()
expect(await fake.run('my-plugin:hi')).toBe('hi')
```
