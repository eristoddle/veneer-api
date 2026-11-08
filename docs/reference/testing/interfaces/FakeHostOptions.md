# Interface: FakeHostOptions

Defined in: [testing.ts:161](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/testing.ts#L161)

## Properties

### installedPlugins?

> `optional` **installedPlugins?**: [`PluginManifest`](../../index/interfaces/PluginManifest.md)[]

Defined in: [testing.ts:163](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/testing.ts#L163)

Other plugins `api.plugins` reports besides this one (Epic 35), as installed and on.

***

### obsidianDailyNotes?

> `optional` **obsidianDailyNotes?**: [`ObsidianDailyNotes`](../../index/interfaces/ObsidianDailyNotes.md) \| `null`

Defined in: [testing.ts:165](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/testing.ts#L165)

What `api.workspace.obsidianDailyNotes` resolves; null (the default) means the project has none.

***

### text?

> `optional` **text?**: `string` \| `null`

Defined in: [testing.ts:167](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/testing.ts#L167)

The open document's text; null (the default) means no document.

***

### openPath?

> `optional` **openPath?**: `string`

Defined in: [testing.ts:169](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/testing.ts#L169)

The API path of the open document, for `vault.process`.

***

### files?

> `optional` **files?**: `Record`\<`string`, `string`\>

Defined in: [testing.ts:171](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/testing.ts#L171)

Closed files by API path, for `vault.process`.

***

### binaryFiles?

> `optional` **binaryFiles?**: `Record`\<`string`, `Uint8Array`\<`ArrayBufferLike`\>\>

Defined in: [testing.ts:173](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/testing.ts#L173)

Image files' bytes by API path, for `vault.readFile` (Story 9.19).

***

### remoteAllowed?

> `optional` **remoteAllowed?**: `boolean`

Defined in: [testing.ts:175](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/testing.ts#L175)

Whether `resources.imageSource` lets remote images through (default false).

***

### imageFailure?

> `optional` **imageFailure?**: `string` \| `null`

Defined in: [testing.ts:180](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/testing.ts#L180)

Makes `vault.saveImage` reject with this code (e.g. `vault/not-image`) instead of saving.
`setImageFailure` changes it later.

***

### settings?

> `optional` **settings?**: `Record`\<`string`, [`SettingValue`](../../index/type-aliases/SettingValue.md)\>

Defined in: [testing.ts:182](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/testing.ts#L182)

Setting values by ID, standing in for what the writer set (FR-44).

***

### project?

> `optional` **project?**: [`WorkspaceProject`](../../index/interfaces/WorkspaceProject.md) \| `null`

Defined in: [testing.ts:184](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/testing.ts#L184)

The open project for `workspace.current()`; null (the default) means nothing is open.

***

### projectType?

> `optional` **projectType?**: [`ResolvedProjectType`](../../index/interfaces/ResolvedProjectType.md) \| `null`

Defined in: [testing.ts:186](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/testing.ts#L186)

What `workspace.projectType()` answers (Story 7.4); null (the default) means no type.

***

### replies?

> `optional` **replies?**: (`string` \| `string`[])[]

Defined in: [testing.ts:192](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/testing.ts#L192)

What `api.providers` answers, one entry per call in order (the last repeats). A string is the
whole reply, an array its pieces. An empty list (the default) has no provider: each call
rejects `provider/none`.

***

### imageReplies?

> `optional` **imageReplies?**: (`"ok"` \| \{ `code`: `string`; `message`: `string`; \})[]

Defined in: [testing.ts:198](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/testing.ts#L198)

What `api.providers.image` answers, one entry per call in order (the last repeats): the
number of pictures is the request's `count`, each a tiny PNG whose first byte after the
signature is the entry's index. An empty list (the default) has no image provider.

***

### sourceFolders?

> `optional` **sourceFolders?**: `object`[]

Defined in: [testing.ts:204](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/testing.ts#L204)

The folders the writer would pick for `api.sources.pickFolder`, in order: a name and its
files (text by relative path). Once they are used up the pick is canceled. `api.sources`
needs the manifest's `needs` to include `sourceFolders`, as the kernel does (Story 27.1).

#### name

> **name**: `string`

#### files

> **files**: `Record`\<`string`, `string`\>

#### markers?

> `optional` **markers?**: `string`[]

***

### aiFeatures?

> `optional` **aiFeatures?**: `boolean`

Defined in: [testing.ts:206](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/testing.ts#L206)

Whether AI features are on (default true). Off, `api.providers` rejects `ai/off` and `api.ai.enabled()` is false.

***

### providerFailure?

> `optional` **providerFailure?**: \{ `code`: `string`; `message`: `string`; \} \| `null`

Defined in: [testing.ts:208](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/testing.ts#L208)

Makes `api.providers` calls reject with this code and sentence instead of answering.

***

### netReplies?

> `optional` **netReplies?**: (`string` \| `Partial`\<[`NetResponse`](../../index/interfaces/NetResponse.md)\>)[]

Defined in: [testing.ts:214](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/testing.ts#L214)

What `api.net.fetch` answers, one entry per call in order (the last repeats). A string is the
body of a 200 answer. An empty list (the default) has no network: each call rejects `offline`.
The fake does not gate by tool: the real host refuses read-only tools and asks the writer.

***

### netPermission?

> `optional` **netPermission?**: [`NetPermission`](../../index/type-aliases/NetPermission.md) \| `Record`\<`string`, [`NetPermission`](../../index/type-aliases/NetPermission.md)\>

Defined in: [testing.ts:220](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/testing.ts#L220)

What `api.net.permission` answers (default `'allowed'`): one answer for every address, or a
map from host (`example.com` or `localhost:8080`) to an answer; an address not in the map is
`'allowed'`.
