# Interface: SoundContribution

Defined in: [index.ts:7889](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L7889)

A sound file a plugin bundles (`contributes.sounds`, Story 28.2).

## Properties

### id

> **id**: `string`

Defined in: [index.ts:7891](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L7891)

`<pluginId>:<name>`; what `api.sound.play` takes.

***

### file

> **file**: `string`

Defined in: [index.ts:7893](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L7893)

A `.ogg`, `.mp3`, or `.wav` file inside the plugin's folder.
