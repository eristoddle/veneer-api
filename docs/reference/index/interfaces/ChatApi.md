# Interface: ChatApi

Defined in: [index.ts:6670](https://github.com/eristoddle/veneer/blob/0389e4afce2718c345f93c7ecf099f3608032e30/packages/api/src/index.ts#L6670)

The project chat (Epic 33). Added in 0.59.0.

## Methods

### open()

> **open**(`options?`): `Promise`\<`void`\>

Defined in: [index.ts:6680](https://github.com/eristoddle/veneer/blob/0389e4afce2718c345f93c7ecf099f3608032e30/packages/api/src/index.ts#L6680)

Opens the chat panel. With a `skill` it always starts a new chat with that skill loaded and
leaves the chat that was open in the writer's list of past chats (Epic 96.4). Rejects `plugin/unavailable` while AI features are off. Added in 0.59.0.

#### Parameters

##### options?

[`ChatOpenOptions`](ChatOpenOptions.md)

#### Returns

`Promise`\<`void`\>

#### Example

```ts
await api.chat.open({ skill: 'my-plugin:interview', prompt: 'Start with my main character.' })
```

***

### onSessionEnded()

> **onSessionEnded**(`handler`): [`Disposable`](Disposable.md)

Defined in: [index.ts:6691](https://github.com/eristoddle/veneer/blob/0389e4afce2718c345f93c7ecf099f3608032e30/packages/api/src/index.ts#L6691)

Calls `handler` when a chat is saved as markdown or deleted. It carries no text from the
conversation. The subscription ends when you dispose it or the plugin unloads. Added in 0.59.0.

#### Parameters

##### handler

(`event`) => `void`

#### Returns

[`Disposable`](Disposable.md)

#### Example

```ts
const subscription = api.chat.onSessionEnded((event) => console.log(event.saved))
subscription.dispose()
```
