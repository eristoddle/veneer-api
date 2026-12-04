# Interface: ChatOpenOptions

Defined in: [index.ts:5989](https://github.com/eristoddle/veneer/blob/5c42338ee75b8d7cedccc6e8a2ed9f138e18252a/packages/api/src/index.ts#L5989)

Options for `api.chat.open` (Epic 33). Added in 0.59.0.

## Properties

### skill?

> `optional` **skill?**: `string`

Defined in: [index.ts:5999](https://github.com/eristoddle/veneer/blob/5c42338ee75b8d7cedccc6e8a2ed9f138e18252a/packages/api/src/index.ts#L5999)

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

Defined in: [index.ts:6007](https://github.com/eristoddle/veneer/blob/5c42338ee75b8d7cedccc6e8a2ed9f138e18252a/packages/api/src/index.ts#L6007)

Text placed in the message box for the writer to read and send; nothing is sent until they
do. At most 2000 characters. Added in 0.59.0.

#### Example

```ts
await api.chat.open({ prompt: 'Help me outline this chapter.' })
```
