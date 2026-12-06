# Interface: ChatSessionEndedEvent

Defined in: [index.ts:6133](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L6133)

What `api.chat.onSessionEnded` hears (Epic 33). Added in 0.59.0.

## Properties

### saved

> **saved**: `boolean`

Defined in: [index.ts:6140](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L6140)

Whether the chat was saved as markdown (true) or deleted (false). Added in 0.59.0.

#### Example

```ts
api.chat.onSessionEnded((event) => console.log(event.saved ? 'Saved' : 'Not saved'))
```

***

### path?

> `optional` **path?**: `string`

Defined in: [index.ts:6149](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L6149)

The saved document's API path, when `saved` is true. Added in 0.59.0.

#### Example

```ts
api.chat.onSessionEnded((event) => {
  if (event.path !== undefined) console.log(`Transcript at ${event.path}`)
})
```
