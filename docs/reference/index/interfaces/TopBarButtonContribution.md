# Interface: TopBarButtonContribution

Defined in: [index.ts:2853](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L2853)

A top-bar button a plugin offers (FR-53, AD-15, UX-DR7). `id` is `<pluginId>:<name>`; `title`
names it in its tooltip and in the "Show in top bar" checklist; `icon` is a Lucide name drawn
like a surface's. Exactly one target, declared in the same manifest: `surface` opens that
surface's side with it selected (or closes the side when it already shows there); `command`
runs that command. The button stays hidden until the writer turns it on, and the plugin is
never told whether it is shown.

## Properties

### id

> **id**: `string`

Defined in: [index.ts:2854](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L2854)

***

### title

> **title**: `string`

Defined in: [index.ts:2855](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L2855)

***

### icon

> **icon**: `string`

Defined in: [index.ts:2856](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L2856)

***

### surface?

> `optional` **surface?**: `string`

Defined in: [index.ts:2857](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L2857)

***

### command?

> `optional` **command?**: `string`

Defined in: [index.ts:2858](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L2858)

***

### usesAI?

> `optional` **usesAI?**: `boolean`

Defined in: [index.ts:2860](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L2860)

True when this feature needs an AI model; hidden while AI features are off.
