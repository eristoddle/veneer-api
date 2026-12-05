# Interface: PluginsChangedEvent

Defined in: [index.ts:159](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L159)

Emitted when a plugin is switched on or off, installed, or removed (Story 60.4, 0.76.0), so a
plugin that lists files by the kinds other plugins declare (`PluginManifest.fileKinds`) can
list again. Carries nothing beyond the type; read `api.plugins.list()` for the new state.

## Example

```ts
api.events.on('plugins:changed', async () => {
  console.log((await api.plugins.list()).filter((p) => p.enabled).length, 'plugins on')
})
```

## Extends

- [`VeneerEvent`](VeneerEvent.md)

## Properties

### type

> `readonly` **type**: `"plugins:changed"`

Defined in: [index.ts:160](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L160)

#### Overrides

[`VeneerEvent`](VeneerEvent.md).[`type`](VeneerEvent.md#type)
