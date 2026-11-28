# Interface: CommandContribution

Defined in: [index.ts:2032](https://github.com/eristoddle/veneer/blob/058f75cca8ca9435ba2615f5a23659d965a67a2b/packages/api/src/index.ts#L2032)

A command contribution. `id` is the full contribution ID, `<pluginId>:<name>`.

## Properties

### id

> **id**: `string`

Defined in: [index.ts:2033](https://github.com/eristoddle/veneer/blob/058f75cca8ca9435ba2615f5a23659d965a67a2b/packages/api/src/index.ts#L2033)

***

### title

> **title**: `string`

Defined in: [index.ts:2034](https://github.com/eristoddle/veneer/blob/058f75cca8ca9435ba2615f5a23659d965a67a2b/packages/api/src/index.ts#L2034)

***

### keywords?

> `optional` **keywords?**: `string`[]

Defined in: [index.ts:2039](https://github.com/eristoddle/veneer/blob/058f75cca8ca9435ba2615f5a23659d965a67a2b/packages/api/src/index.ts#L2039)

Extra words the command palette matches as if they were in the title (Story 18.4): at most
`MAX_KEYWORDS` (10), each 1 to `MAX_KEYWORD_LENGTH` (40) characters. Added in 0.47.0.

***

### extensions?

> `optional` **extensions?**: `string`[]

Defined in: [index.ts:2049](https://github.com/eristoddle/veneer/blob/058f75cca8ca9435ba2615f5a23659d965a67a2b/packages/api/src/index.ts#L2049)

List this command (in the palette and the menus) only while the open document's extension is
one of these: 1 to 4 lowercase extensions, never `md` or `markdown`. With no document open
nothing matches. A keybinding to the command still runs it. Added in 0.75.0.

#### Example

```ts
// manifest.json: { "id": "script:export-pdf", "title": "Export PDF", "extensions": ["fountain"] }
const command: CommandContribution = { id: 'script:export-pdf', title: 'Export PDF', extensions: ['fountain'] }
```

***

### usesAI?

> `optional` **usesAI?**: `boolean`

Defined in: [index.ts:2051](https://github.com/eristoddle/veneer/blob/058f75cca8ca9435ba2615f5a23659d965a67a2b/packages/api/src/index.ts#L2051)

True when this feature needs an AI model; hidden while AI features are off.

***

### menu?

> `optional` **menu?**: `"export"`

Defined in: [index.ts:2061](https://github.com/eristoddle/veneer/blob/058f75cca8ca9435ba2615f5a23659d965a67a2b/packages/api/src/index.ts#L2061)

`"export"` lists this command in the File > Export submenu as well as the palette, so a
writer looking for ways to get a document out finds every plugin's export in one place. The
command shows there only while its plugin is on. Added in 0.90.0.

#### Example

```ts
// manifest.json: { "id": "script:export-pdf", "title": "Export PDF", "menu": "export" }
const command: CommandContribution = { id: 'script:export-pdf', title: 'Export PDF', menu: 'export' }
```
