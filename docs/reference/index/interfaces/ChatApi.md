# Interface: ChatApi

Defined in: [index.ts:6109](https://github.com/eristoddle/veneer/blob/5b2c11759af2cfb743730e3eed6a31f2f17a3bf8/packages/api/src/index.ts#L6109)

The project chat (Epic 33). Added in 0.59.0.

## Methods

### open()

> **open**(`options?`): `Promise`\<`void`\>

Defined in: [index.ts:6120](https://github.com/eristoddle/veneer/blob/5b2c11759af2cfb743730e3eed6a31f2f17a3bf8/packages/api/src/index.ts#L6120)

Opens the chat panel. With a `skill` it starts a new session with that skill loaded, after
the writer has dealt with a live one (Done, Discard, or cancel: a cancel rejects
`plugin/failed`). Rejects `plugin/unavailable` while AI features are off. Added in 0.59.0.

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

Defined in: [index.ts:6131](https://github.com/eristoddle/veneer/blob/5b2c11759af2cfb743730e3eed6a31f2f17a3bf8/packages/api/src/index.ts#L6131)

Calls `handler` when a session ends with Done or Discard. It carries no text from the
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
