# Interface: PluginSpeechDeclaration

Defined in: [index.ts:3886](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L3886)

The manifest's `speech` line (Epic 50, 66): what the plugin does with the speech engines.
`reason` is one sentence (1 to 120 characters) the plugin's details page shows. `listens` (the
default) turns the writer's voice into text through `api.speech.listen` and shows "Uses the
microphone". `reads: true` (0.79.0) reads the document aloud through `api.speech.read`, and the
page shows "Reads your writing aloud"; a plugin that only reads sets nothing else, because
`listens` is then false unless it is stated. Either one makes the Speech page in Settings show
while the plugin is on. Added in 0.67.0; `reads` and `listens` in 0.79.0.

## Example

```ts
const reader: PluginSpeechDeclaration = { reason: 'To read your draft aloud.', reads: true }
```

## Properties

### reason

> **reason**: `string`

Defined in: [index.ts:3888](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L3888)

One line, 1 to 120 characters.

***

### reads?

> `optional` **reads?**: `boolean`

Defined in: [index.ts:3890](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L3890)

The plugin reads the document aloud with `api.speech.read` (0.79.0).

***

### listens?

> `optional` **listens?**: `boolean`

Defined in: [index.ts:3892](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L3892)

The plugin listens with `api.speech.listen`; true unless `reads` is set and this is not (0.79.0).
