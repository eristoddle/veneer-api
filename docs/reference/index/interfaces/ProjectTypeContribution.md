# Interface: ProjectTypeContribution

Defined in: [index.ts:3429](https://github.com/eristoddle/veneer/blob/0e7624310b80156da0b3398190bb60529718f2e1/packages/api/src/index.ts#L3429)

A kind of project a plugin offers (FR-36, AD-13). The ID is `<pluginId>/<typeId>`. A project has
exactly one type; the schema covers frontmatter fields and default settings only, and only
advises. `extends` names another type (of this or any plugin): the child inherits its
frontmatter fields and default settings, and satisfies a `requiredProjectType` of the parent.

## Properties

### id

> **id**: `string`

Defined in: [index.ts:3430](https://github.com/eristoddle/veneer/blob/0e7624310b80156da0b3398190bb60529718f2e1/packages/api/src/index.ts#L3430)

***

### name

> **name**: `string`

Defined in: [index.ts:3431](https://github.com/eristoddle/veneer/blob/0e7624310b80156da0b3398190bb60529718f2e1/packages/api/src/index.ts#L3431)

***

### description?

> `optional` **description?**: `string`

Defined in: [index.ts:3432](https://github.com/eristoddle/veneer/blob/0e7624310b80156da0b3398190bb60529718f2e1/packages/api/src/index.ts#L3432)

***

### extends?

> `optional` **extends?**: `string`

Defined in: [index.ts:3433](https://github.com/eristoddle/veneer/blob/0e7624310b80156da0b3398190bb60529718f2e1/packages/api/src/index.ts#L3433)

***

### base?

> `optional` **base?**: `boolean`

Defined in: [index.ts:3439](https://github.com/eristoddle/veneer/blob/0e7624310b80156da0b3398190bb60529718f2e1/packages/api/src/index.ts#L3439)

True for a type that exists only for other types to `extend` (Epic 41): the type picker
never offers it and folder detection never assigns it. A project already set to it keeps
working. Leave it off for a type a writer might really choose.

***

### frontmatter?

> `optional` **frontmatter?**: [`FrontmatterField`](FrontmatterField.md)[]

Defined in: [index.ts:3440](https://github.com/eristoddle/veneer/blob/0e7624310b80156da0b3398190bb60529718f2e1/packages/api/src/index.ts#L3440)

***

### settings?

> `optional` **settings?**: `Record`\<`string`, [`SettingValue`](../type-aliases/SettingValue.md)\>

Defined in: [index.ts:3442](https://github.com/eristoddle/veneer/blob/0e7624310b80156da0b3398190bb60529718f2e1/packages/api/src/index.ts#L3442)

Default values for declared settings, by setting ID, while a project has this type.

***

### homePanel?

> `optional` **homePanel?**: `string`

Defined in: [index.ts:3450](https://github.com/eristoddle/veneer/blob/0e7624310b80156da0b3398190bb60529718f2e1/packages/api/src/index.ts#L3450)

The surface ID of the panel that is this type's home (Epic 20): when a project of the type
opens, the left sidebar shows it in place of Files (Files stays one click away in the
switcher). Any plugin's surface, as long as it is a project panel (`scope: "project"`) or sits
on the left; anything else is ignored. A child type inherits it unless it names its own. The
writer can set a project's home back to Files in Settings.

***

### templates?

> `optional` **templates?**: [`DocumentTemplate`](DocumentTemplate.md)[]

Defined in: [index.ts:3452](https://github.com/eristoddle/veneer/blob/0e7624310b80156da0b3398190bb60529718f2e1/packages/api/src/index.ts#L3452)

Documents this type can make from New Document (Epic 20).

***

### folders?

> `optional` **folders?**: `string`[]

Defined in: [index.ts:3457](https://github.com/eristoddle/veneer/blob/0e7624310b80156da0b3398190bb60529718f2e1/packages/api/src/index.ts#L3457)

Project-relative folders the type expects (at most 20, no `..`). When the type is assigned,
the writer is asked once whether to create the missing ones; nothing else checks them.

***

### detect?

> `optional` **detect?**: [`ProjectTypeDetect`](ProjectTypeDetect.md)

Defined in: [index.ts:3459](https://github.com/eristoddle/veneer/blob/0e7624310b80156da0b3398190bb60529718f2e1/packages/api/src/index.ts#L3459)

How the type recognizes a folder it fits.

***

### cards?

> `optional` **cards?**: [`ProjectTypeCards`](ProjectTypeCards.md)

Defined in: [index.ts:3464](https://github.com/eristoddle/veneer/blob/0e7624310b80156da0b3398190bb60529718f2e1/packages/api/src/index.ts#L3464)

How Files cards are filled for this type, and which folders show as cards (Story 29.4). A
child type inherits this and overrides it per key. The writer can swap any slot.

***

### chatTranscripts?

> `optional` **chatTranscripts?**: [`ProjectTypeChatTranscripts`](ProjectTypeChatTranscripts.md)

Defined in: [index.ts:3474](https://github.com/eristoddle/veneer/blob/0e7624310b80156da0b3398190bb60529718f2e1/packages/api/src/index.ts#L3474)

Lets a saved chat become one of this type's documents (the diary type: today's entry). Save
then offers "Save as today's entry" first, filled through `template`. A child type inherits
it. Added in 0.59.0.

#### Example

```ts
// manifest.json, in a project type: { "id": "notes/daily", "name": "Daily", "templates": [{ "id": "chat", "name": "Chat", "pattern": "{{date:YYYY-MM-DD}}.md", "body": "# {{date:LL}}\n\n## Chat\n\n" }], "chatTranscripts": { "template": "chat" } }
const transcripts: ProjectTypeChatTranscripts = { template: 'chat' }
```

***

### keepFromModels?

> `optional` **keepFromModels?**: [`ProjectTypeKeepRule`](ProjectTypeKeepRule.md)[]

Defined in: [index.ts:3486](https://github.com/eristoddle/veneer/blob/0e7624310b80156da0b3398190bb60529718f2e1/packages/api/src/index.ts#L3486)

Files this type keeps from every model (Story 49.1): a document whose front matter has one of
these key and value pairs (the value is a string or a list that contains it, ignoring case) is
never read by the project chat, never found by its search, and never changed by its proposals;
the chat names the key instead. The selection box is unchanged: it sends only what the writer
selects. A child type adds to its parent's rules. Added in 0.66.0.

#### Example

```ts
// manifest.json, in a project type: { "id": "fiction/novel", "name": "Novel", "keepFromModels": [{ "key": "context", "values": ["never"] }] }
const rules: ProjectTypeKeepRule[] = [{ key: 'context', values: ['never'] }]
```
