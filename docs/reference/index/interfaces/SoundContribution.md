# Interface: SoundContribution

Defined in: [index.ts:8504](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L8504)

A sound file a plugin bundles (`contributes.sounds`, Story 28.2).

## Properties

### id

> **id**: `string`

Defined in: [index.ts:8506](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L8506)

`<pluginId>:<name>`; what `api.sound.play` takes.

***

### file

> **file**: `string`

Defined in: [index.ts:8508](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L8508)

A `.ogg`, `.mp3`, or `.wav` file inside the plugin's folder.
