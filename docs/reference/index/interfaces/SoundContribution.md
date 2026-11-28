# Interface: SoundContribution

Defined in: [index.ts:7694](https://github.com/eristoddle/veneer/blob/058f75cca8ca9435ba2615f5a23659d965a67a2b/packages/api/src/index.ts#L7694)

A sound file a plugin bundles (`contributes.sounds`, Story 28.2).

## Properties

### id

> **id**: `string`

Defined in: [index.ts:7696](https://github.com/eristoddle/veneer/blob/058f75cca8ca9435ba2615f5a23659d965a67a2b/packages/api/src/index.ts#L7696)

`<pluginId>:<name>`; what `api.sound.play` takes.

***

### file

> **file**: `string`

Defined in: [index.ts:7698](https://github.com/eristoddle/veneer/blob/058f75cca8ca9435ba2615f5a23659d965a67a2b/packages/api/src/index.ts#L7698)

A `.ogg`, `.mp3`, or `.wav` file inside the plugin's folder.
