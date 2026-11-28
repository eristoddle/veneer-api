# Interface: ChatOpenOptions

Defined in: [index.ts:5968](https://github.com/eristoddle/veneer/blob/00df7b93cc88969976d9df948b66c3d29861c289/packages/api/src/index.ts#L5968)

Options for `api.chat.open` (Epic 33). Added in 0.59.0.

## Properties

### skill?

> `optional` **skill?**: `string`

Defined in: [index.ts:5978](https://github.com/eristoddle/veneer/blob/00df7b93cc88969976d9df948b66c3d29861c289/packages/api/src/index.ts#L5978)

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

Defined in: [index.ts:5986](https://github.com/eristoddle/veneer/blob/00df7b93cc88969976d9df948b66c3d29861c289/packages/api/src/index.ts#L5986)

Text placed in the message box for the writer to read and send; nothing is sent until they
do. At most 2000 characters. Added in 0.59.0.

#### Example

```ts
await api.chat.open({ prompt: 'Help me outline this chapter.' })
```
