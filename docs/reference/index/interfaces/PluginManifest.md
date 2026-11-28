# Interface: PluginManifest

Defined in: [index.ts:3879](https://github.com/eristoddle/veneer/blob/00df7b93cc88969976d9df948b66c3d29861c289/packages/api/src/index.ts#L3879)

`manifest.json` (AD-5).

## Properties

### id

> **id**: `string`

Defined in: [index.ts:3881](https://github.com/eristoddle/veneer/blob/00df7b93cc88969976d9df948b66c3d29861c289/packages/api/src/index.ts#L3881)

Lowercase-hyphen, e.g. `word-count`.

***

### name

> **name**: `string`

Defined in: [index.ts:3883](https://github.com/eristoddle/veneer/blob/00df7b93cc88969976d9df948b66c3d29861c289/packages/api/src/index.ts#L3883)

Display name, used in notices ("<name> failed to load: ...").

***

### version

> **version**: `string`

Defined in: [index.ts:3884](https://github.com/eristoddle/veneer/blob/00df7b93cc88969976d9df948b66c3d29861c289/packages/api/src/index.ts#L3884)

***

### apiVersion

> **apiVersion**: `string`

Defined in: [index.ts:3886](https://github.com/eristoddle/veneer/blob/00df7b93cc88969976d9df948b66c3d29861c289/packages/api/src/index.ts#L3886)

The API versions this plugin accepts: `^x.y.z` or an exact `x.y.z`.

***

### main?

> `optional` **main?**: `string`

Defined in: [index.ts:3893](https://github.com/eristoddle/veneer/blob/00df7b93cc88969976d9df948b66c3d29861c289/packages/api/src/index.ts#L3893)

Entry module path, relative to the plugin folder. Bundled plugins must use `index.ts`: the
composition root (`src/renderer/plugins.ts`) globs only that file. Optional only for a
package that contributes nothing but `themes` and `colors` (Epic 19, 0.48.0): such a package
has no code and nothing runs.

***

### contributes

> **contributes**: [`PluginContributions`](../type-aliases/PluginContributions.md)

Defined in: [index.ts:3894](https://github.com/eristoddle/veneer/blob/00df7b93cc88969976d9df948b66c3d29861c289/packages/api/src/index.ts#L3894)

***

### requiredProjectType?

> `optional` **requiredProjectType?**: `string` \| `string`[]

Defined in: [index.ts:3903](https://github.com/eristoddle/veneer/blob/00df7b93cc88969976d9df948b66c3d29861c289/packages/api/src/index.ts#L3903)

A project type (`<pluginId>/<typeId>`) the open project must have, or have a type that
`extends` it, for the plugin to be active (FR-38, AD-13). Elsewhere it stays inactive and
Settings says which type it needs. A loose file has no type, so such a plugin is inactive
there; a plugin without this field works everywhere. A list of 1 to 8 IDs means any one of
them: the plugin is active when the open project is, or extends, any of the listed types
(Added in 0.70.0).

***

### description?

> `optional` **description?**: `string`

Defined in: [index.ts:3912](https://github.com/eristoddle/veneer/blob/00df7b93cc88969976d9df948b66c3d29861c289/packages/api/src/index.ts#L3912)

One line (at most 160 characters) saying what the plugin or theme does; Settings > Plugins
and Browse show it under the name. Added in 0.58.0.

#### Example

```ts
// manifest.json: { "id": "notes", "name": "Notes", "description": "Daily notes with a calendar." }
const description: string = 'Daily notes with a calendar.'
```

***

### activationEvents?

> `optional` **activationEvents?**: `` `${string}:${string}` ``[]

Defined in: [index.ts:3914](https://github.com/eristoddle/veneer/blob/00df7b93cc88969976d9df948b66c3d29861c289/packages/api/src/index.ts#L3914)

Events that activate the plugin before first use of a contribution.

***

### needs?

> `optional` **needs?**: `string`[]

Defined in: [index.ts:3916](https://github.com/eristoddle/veneer/blob/00df7b93cc88969976d9df948b66c3d29861c289/packages/api/src/index.ts#L3916)

Declared capabilities. Recorded, not enforced, until Epic 6.

***

### ai?

> `optional` **ai?**: [`PluginAiLevel`](../type-aliases/PluginAiLevel.md)

Defined in: [index.ts:3923](https://github.com/eristoddle/veneer/blob/00df7b93cc88969976d9df948b66c3d29861c289/packages/api/src/index.ts#L3923)

How much the plugin depends on an AI model. `none` has no AI contribution; `optional` has
some, which are hidden while AI features are off; `required` is useless without AI and does
not load while it is off. When absent it is derived: `optional` if any contribution sets
`usesAI`, a tool sets `needsProvider`, or the plugin bundles skills, otherwise `none`.

***

### speech?

> `optional` **speech?**: [`PluginSpeechDeclaration`](PluginSpeechDeclaration.md)

Defined in: [index.ts:3935](https://github.com/eristoddle/veneer/blob/00df7b93cc88969976d9df948b66c3d29861c289/packages/api/src/index.ts#L3935)

Declares that the plugin listens to the writer through `api.speech`. `reason` is one sentence
(1 to 120 characters) the plugin's details page shows beside "Uses the microphone". Without
it, `api.speech.listen` rejects `plugin/undeclared-contribution`. Since 0.79.0 a plugin that
reads the document aloud declares `reads: true` (see `PluginSpeechDeclaration`); either form
makes the Speech page in Settings show while the plugin is on. Added in 0.67.0.

#### Example

```ts
// manifest.json: { "id": "speak", "speech": { "reason": "To turn what you say into text." } }
const speech: PluginManifest['speech'] = { reason: 'To turn what you say into text.' }
```

***

### programs?

> `optional` **programs?**: [`ProgramDeclaration`](ProgramDeclaration.md)[]

Defined in: [index.ts:3946](https://github.com/eristoddle/veneer/blob/00df7b93cc88969976d9df948b66c3d29861c289/packages/api/src/index.ts#L3946)

Declares the programs the plugin runs through `api.programs` (up to 8). `name` is a bare
program name (no path), `reason` one sentence (1 to 120 characters) the details page shows as
"Runs <name> on this Mac: <reason>". A program not listed here rejects
`plugin/undeclared-contribution`. Added in 0.68.0.

#### Example

```ts
// manifest.json: { "id": "git", "programs": [{ "name": "git", "reason": "To commit this project." }] }
const programs: PluginManifest['programs'] = [{ name: 'git', reason: 'To commit this project.' }]
```

***

### documentTypes?

> `optional` **documentTypes?**: [`DocumentTypeDeclaration`](DocumentTypeDeclaration.md)[]

Defined in: [index.ts:3963](https://github.com/eristoddle/veneer/blob/00df7b93cc88969976d9df948b66c3d29861c289/packages/api/src/index.ts#L3963)

Declares file types the plugin makes into documents (up to 4). A file with a declared
`extension` opens like a markdown file: plain text, saved by the same atomic write (line
endings, BOM, and encoding kept), changed only through editor transactions while open,
searched, and counted. Front matter and live preview do not apply to it. With the plugin
switched off the file still opens, as plain text. `extension` is lowercase letters and digits
(never `md`, `markdown`, an image, or a code or data type); `name` is a short label. Pair it
with an editing mode that lists the extension in `extensions`. Added in 0.69.0. With
`markdown: true` (0.72.0) the type opens as a markdown document instead: live preview, front
matter, links, and the selection box all work, and the plugin's syntax contributions apply;
with the plugin switched off it opens as plain text.

#### Example

```ts
// manifest.json: { "id": "script", "documentTypes": [{ "extension": "fountain", "name": "Screenplay" }] }
const documentTypes: PluginManifest['documentTypes'] = [{ extension: 'fountain', name: 'Screenplay' }]
```

***

### fileKinds?

> `optional` **fileKinds?**: `string`[]

Defined in: [index.ts:3975](https://github.com/eristoddle/veneer/blob/00df7b93cc88969976d9df948b66c3d29861c289/packages/api/src/index.ts#L3975)

File kinds the plugin works with (up to 16 lowercase extensions, no dot): the Files panel
lists files of these kinds while the plugin is switched on. `md`, `markdown`, and the image
extensions are refused (always listed); data and document kinds such as `docx`, `csv`, `json`,
`pdf`, and `epub` are allowed. A `documentTypes` extension counts without being repeated.
Added in 0.76.0.

#### Example

```ts
// manifest.json: { "id": "docx-revisions", "fileKinds": ["docx"] }
const fileKinds: PluginManifest['fileKinds'] = ['docx']
```
