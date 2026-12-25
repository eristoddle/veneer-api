# Interface: SoundContribution

Defined in: [index.ts:8521](https://github.com/eristoddle/veneer/blob/eda187db598e1daebce509a56621e66c8fdb0ff3/packages/api/src/index.ts#L8521)

A sound file a plugin bundles (`contributes.sounds`, Story 28.2).

## Properties

### id

> **id**: `string`

Defined in: [index.ts:8523](https://github.com/eristoddle/veneer/blob/eda187db598e1daebce509a56621e66c8fdb0ff3/packages/api/src/index.ts#L8523)

`<pluginId>:<name>`; what `api.sound.play` takes.

***

### file

> **file**: `string`

Defined in: [index.ts:8525](https://github.com/eristoddle/veneer/blob/eda187db598e1daebce509a56621e66c8fdb0ff3/packages/api/src/index.ts#L8525)

A `.ogg`, `.mp3`, or `.wav` file inside the plugin's folder.
