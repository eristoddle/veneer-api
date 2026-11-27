# Interface: TopBarButtonContribution

Defined in: index.ts:2537

A top-bar button a plugin offers (FR-53, AD-15, UX-DR7). `id` is `<pluginId>:<name>`; `title`
names it in its tooltip and in the "Show in top bar" checklist; `icon` is a Lucide name drawn
like a surface's. Exactly one target, declared in the same manifest: `surface` opens that
surface's side with it selected (or closes the side when it already shows there); `command`
runs that command. The button stays hidden until the writer turns it on, and the plugin is
never told whether it is shown.

## Properties

### id

> **id**: `string`

Defined in: index.ts:2538

***

### title

> **title**: `string`

Defined in: index.ts:2539

***

### icon

> **icon**: `string`

Defined in: index.ts:2540

***

### surface?

> `optional` **surface?**: `string`

Defined in: index.ts:2541

***

### command?

> `optional` **command?**: `string`

Defined in: index.ts:2542

***

### usesAI?

> `optional` **usesAI?**: `boolean`

Defined in: index.ts:2544

True when this feature needs an AI model; hidden while AI features are off.
