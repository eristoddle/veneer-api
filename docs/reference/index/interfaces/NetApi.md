# Interface: NetApi

Defined in: [index.ts:4601](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/index.ts#L4601)

The network (FR-51, AD-6). Plugins never reach the network themselves: the renderer is
sandboxed, and this is main's proxied fetch. A tool marked `readOnly` is refused
(`plugin/read-only-tool`). Any other tool makes the writer confirm the first time
("<Tool> from <Plugin> wants to connect to example.com. Allow it?"); declining rejects
`plugin/declined` and nothing is sent. From a command or an event handler the same first-time
question is asked in a notice ("<Plugin> wants to connect to example.com. Allow it?"), once per
plugin and address; declining rejects `plugin/declined`. Addresses on this computer or its local
network are refused (`net/blocked`), and so is a redirect to one, unless the writer has allowed
that address for this plugin in Settings > Plugins. Bodies may be text, bytes, or a multipart
form, and an answer may be read as bytes (see `NetRequest`). Failures reject with `offline`,
`timeout`, `canceled`, `net/blocked`, `net/invalid`, or `net/too-large`, and a plain sentence.

## Methods

### permission()

> **permission**(`url`): `Promise`\<[`NetPermission`](../type-aliases/NetPermission.md)\>

Defined in: [index.ts:4614](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/index.ts#L4614)

Whether a fetch of `url` would go ahead, without sending anything and without asking:
`allowed` (the writer has said yes for this plugin and address), `ask` (a fetch would raise
the Allow question first), `declined` (the writer said no this session), or `blocked` (an
address on this computer or its local network that the writer has not allowed in Settings >
Plugins, or not a web address). It grants nothing.

#### Parameters

##### url

`string`

#### Returns

`Promise`\<[`NetPermission`](../type-aliases/NetPermission.md)\>

#### Example

```ts
const state = await api.net.permission('https://example.com/api/words')
if (state === 'ask') console.log('Waiting for you to allow example.com')
```

***

### fetch()

> **fetch**(`request`, `signal?`): `Promise`\<[`NetResponse`](NetResponse.md)\>

Defined in: [index.ts:4623](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/index.ts#L4623)

One request, answered in full.

#### Parameters

##### request

[`NetRequest`](NetRequest.md)

##### signal?

`AbortSignal`

#### Returns

`Promise`\<[`NetResponse`](NetResponse.md)\>

#### Example

```ts
const response = await api.net.fetch({ url: 'https://example.com/api/words?q=quick' })
const words = response.ok ? (JSON.parse(response.text) as string[]) : []
```
