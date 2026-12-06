# Interface: ChatOpenOptions

Defined in: [index.ts:6124](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/index.ts#L6124)

Options for `api.chat.open` (Epic 33). Added in 0.59.0.

## Properties

### skill?

> `optional` **skill?**: `string`

Defined in: [index.ts:6134](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/index.ts#L6134)

The skill to load into a new session: one this plugin bundles (`<pluginId>:<name>`) or one of
the writer's own (`skill.user:<name>`, `skill.project:<name>`). Another plugin's skill is
refused with `chat/skill-not-allowed`. A skill that is not interactive still loads; the chat
is where it runs. Added in 0.59.0.

#### Example

```ts
await api.chat.open({ skill: 'my-plugin:interview' })
```

***

### prompt?

> `optional` **prompt?**: `string`

Defined in: [index.ts:6142](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/index.ts#L6142)

Text placed in the message box for the writer to read and send; nothing is sent until they
do. At most 2000 characters. Added in 0.59.0.

#### Example

```ts
await api.chat.open({ prompt: 'Help me outline this chapter.' })
```
