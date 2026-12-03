# Function: createFakeHost()

> **createFakeHost**(`manifest`, `entry`, `options?`): [`FakeHost`](../interfaces/FakeHost.md)

Defined in: [testing.ts:968](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/testing.ts#L968)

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
