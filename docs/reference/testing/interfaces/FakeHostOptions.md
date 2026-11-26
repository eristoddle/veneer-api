# Interface: FakeHostOptions

Defined in: [testing.ts:207](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/testing.ts#L207)

## Properties

### secretPrompts?

> `optional` **secretPrompts?**: `Record`\<`string`, `string` \| `null`\>

Defined in: [testing.ts:212](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/testing.ts#L212)

What `api.secrets.prompt` does per sealed secret name (Story 44.1): a string is the value the
writer typed (stored, resolves true); null (or a name left out) is Cancel (resolves false).

***

### secretSites?

> `optional` **secretSites?**: `Record`\<`string`, `string`\>

Defined in: [testing.ts:218](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/testing.ts#L218)

The site address the writer types with a `writerHost` secret (0.77.0), per secret name, such as
`https://example.com`. A secret with `writerHost` whose address is left out (or not an https
address) is Cancel.

***

### oauthSignIn?

> `optional` **oauthSignIn?**: `Record`\<`string`, `boolean`\>

Defined in: [testing.ts:223](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/testing.ts#L223)

What `api.oauth.signIn` does per service name (0.78.0): `true` (the default) signs in, `false`
is the writer cancelling. The fake never opens a browser or holds a token.

***

### oauthSignedIn?

> `optional` **oauthSignedIn?**: `string`[]

Defined in: [testing.ts:225](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/testing.ts#L225)

Services already signed in (a client stored), by name (0.78.0).

***

### installedPlugins?

> `optional` **installedPlugins?**: [`PluginManifest`](../../index/interfaces/PluginManifest.md)[]

Defined in: [testing.ts:227](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/testing.ts#L227)

Other plugins `api.plugins` reports besides this one (Epic 35), as installed and on.

***

### speech?

> `optional` **speech?**: `object`

Defined in: [testing.ts:237](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/testing.ts#L237)

What `api.speech.status` answers (default `ready`), and what `api.speech.listen` says next, in
order (0.67.0): a string is the words heard, `null` is the writer cancelling. When the list
runs out `listen` resolves `{ text: '' }`. `speechFailure` makes `listen` reject with that
code instead. For a plugin that reads aloud (`speech.reads`, 0.79.0): `readNothing` makes
`api.speech.read` resolve `null` (nothing to read, or the writer said no to a remote voice),
and `readFailure` makes it reject with that code. A started read stays `reading` until the test
calls `endRead()` or the handle's `stop`.

#### status?

> `optional` **status?**: [`SpeechStatus`](../../index/type-aliases/SpeechStatus.md)

#### heard?

> `optional` **heard?**: (`string` \| `null`)[]

#### failure?

> `optional` **failure?**: `string`

#### readNothing?

> `optional` **readNothing?**: `boolean`

#### readFailure?

> `optional` **readFailure?**: `string`

***

### programs?

> `optional` **programs?**: `object`

Defined in: [testing.ts:250](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/testing.ts#L250)

How `api.programs` answers (0.68.0). Every declared program counts as installed unless it is
in `missing` (then `available` says not found and `run` rejects `program/not-found`).
`results` are what the next runs resolve with, in order (an empty list runs out to code 0 and
no output); `run` computes a result instead. `failure` makes every run reject with that code.

#### missing?

> `optional` **missing?**: `string`[]

#### results?

> `optional` **results?**: [`ProgramResult`](../../index/interfaces/ProgramResult.md)[]

#### run?

> `optional` **run?**: (`name`, `args`, `options`) => [`ProgramResult`](../../index/interfaces/ProgramResult.md) \| `Promise`\<[`ProgramResult`](../../index/interfaces/ProgramResult.md)\>

##### Parameters

###### name

`string`

###### args

`string`[]

###### options

[`ProgramRunOptions`](../../index/interfaces/ProgramRunOptions.md) \| `undefined`

##### Returns

[`ProgramResult`](../../index/interfaces/ProgramResult.md) \| `Promise`\<[`ProgramResult`](../../index/interfaces/ProgramResult.md)\>

#### failure?

> `optional` **failure?**: `string`

***

### obsidianDailyNotes?

> `optional` **obsidianDailyNotes?**: [`ObsidianDailyNotes`](../../index/interfaces/ObsidianDailyNotes.md) \| `null`

Defined in: [testing.ts:261](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/testing.ts#L261)

What `api.workspace.obsidianDailyNotes` resolves; null (the default) means the project has none.

***

### text?

> `optional` **text?**: `string` \| `null`

Defined in: [testing.ts:263](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/testing.ts#L263)

The open document's text; null (the default) means no document.

***

### openPath?

> `optional` **openPath?**: `string`

Defined in: [testing.ts:265](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/testing.ts#L265)

The API path of the open document, for `vault.process`.

***

### files?

> `optional` **files?**: `Record`\<`string`, `string`\>

Defined in: [testing.ts:267](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/testing.ts#L267)

Closed files by API path, for `vault.process`.

***

### binaryFiles?

> `optional` **binaryFiles?**: `Record`\<`string`, `Uint8Array`\<`ArrayBufferLike`\>\>

Defined in: [testing.ts:269](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/testing.ts#L269)

Image files' bytes by API path, for `vault.readFile` (Story 9.19).

***

### remoteAllowed?

> `optional` **remoteAllowed?**: `boolean`

Defined in: [testing.ts:271](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/testing.ts#L271)

Whether `resources.imageSource` lets remote images through (default false).

***

### imageFailure?

> `optional` **imageFailure?**: `string` \| `null`

Defined in: [testing.ts:276](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/testing.ts#L276)

Makes `vault.saveImage` reject with this code (e.g. `vault/not-image`) instead of saving.
`setImageFailure` changes it later.

***

### settings?

> `optional` **settings?**: `Record`\<`string`, [`SettingValue`](../../index/type-aliases/SettingValue.md)\>

Defined in: [testing.ts:278](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/testing.ts#L278)

Setting values by ID, standing in for what the writer set (FR-44).

***

### project?

> `optional` **project?**: [`WorkspaceProject`](../../index/interfaces/WorkspaceProject.md) \| `null`

Defined in: [testing.ts:280](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/testing.ts#L280)

The open project for `workspace.current()`; null (the default) means nothing is open.

***

### projectType?

> `optional` **projectType?**: [`ResolvedProjectType`](../../index/interfaces/ResolvedProjectType.md) \| `null`

Defined in: [testing.ts:282](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/testing.ts#L282)

What `workspace.projectType()` answers (Story 7.4); null (the default) means no type.

***

### replies?

> `optional` **replies?**: (`string` \| `string`[])[]

Defined in: [testing.ts:288](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/testing.ts#L288)

What `api.providers` answers, one entry per call in order (the last repeats). A string is the
whole reply, an array its pieces. An empty list (the default) has no provider: each call
rejects `provider/none`.

***

### slowModel?

> `optional` **slowModel?**: `boolean`

Defined in: [testing.ts:294](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/testing.ts#L294)

When true, each `api.providers` call is slow: it waits until its `signal` aborts (it then
rejects `canceled`) or the test calls `releaseModel()`, which lets every waiting call answer
from `replies`. For testing a plugin that cancels a pending call (Story 67.5).

***

### imageReplies?

> `optional` **imageReplies?**: (`"ok"` \| \{ `code`: `string`; `message`: `string`; \})[]

Defined in: [testing.ts:300](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/testing.ts#L300)

What `api.providers.image` answers, one entry per call in order (the last repeats): the
number of pictures is the request's `count`, each a tiny PNG whose first byte after the
signature is the entry's index. An empty list (the default) has no image provider.

***

### sourceFolders?

> `optional` **sourceFolders?**: `object`[]

Defined in: [testing.ts:306](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/testing.ts#L306)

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

Defined in: [testing.ts:308](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/testing.ts#L308)

Whether AI features are on (default true). Off, `api.providers` rejects `ai/off` and `api.ai.enabled()` is false.

***

### providerFailure?

> `optional` **providerFailure?**: \{ `code`: `string`; `message`: `string`; \} \| `null`

Defined in: [testing.ts:310](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/testing.ts#L310)

Makes `api.providers` calls reject with this code and sentence instead of answering.

***

### netReplies?

> `optional` **netReplies?**: (`string` \| `Partial`\<[`NetResponse`](../../index/interfaces/NetResponse.md)\>)[]

Defined in: [testing.ts:316](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/testing.ts#L316)

What `api.net.fetch` answers, one entry per call in order (the last repeats). A string is the
body of a 200 answer. An empty list (the default) has no network: each call rejects `offline`.
The fake does not gate by tool: the real host refuses read-only tools and asks the writer.

***

### netPermission?

> `optional` **netPermission?**: [`NetAccess`](../../index/type-aliases/NetAccess.md) \| `Record`\<`string`, [`NetAccess`](../../index/type-aliases/NetAccess.md)\>

Defined in: [testing.ts:323](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/testing.ts#L323)

What `api.net.permission` answers (default `'allowed'`): one answer for every address, or a
map from host (`example.com` or `localhost:8080`) to an answer; an address not in the map is
`'allowed'`. `requestAccess` also answers `'unresolved'` and `'offline'`; `permission` reports
those as `'blocked'`.
