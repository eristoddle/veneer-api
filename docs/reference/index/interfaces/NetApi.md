# Interface: NetApi

Defined in: [index.ts:7245](https://github.com/eristoddle/veneer/blob/fae606336595ace8ba206799b110d6d6a08e89d7/packages/api/src/index.ts#L7245)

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
`timeout`, `canceled`, `net/blocked`, `net/invalid`, `net/secret-host`, `secrets/missing`, or
`net/too-large`, and a plain sentence.

## Methods

### permission()

> **permission**(`url`): `Promise`\<[`NetPermission`](../type-aliases/NetPermission.md)\>

Defined in: [index.ts:7258](https://github.com/eristoddle/veneer/blob/fae606336595ace8ba206799b110d6d6a08e89d7/packages/api/src/index.ts#L7258)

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

### requestAccess()

> **requestAccess**(`urls`, `reason`): `Promise`\<[`NetAccess`](../type-aliases/NetAccess.md)[]\>

Defined in: [index.ts:7281](https://github.com/eristoddle/veneer/blob/fae606336595ace8ba206799b110d6d6a08e89d7/packages/api/src/index.ts#L7281)

Asks the writer once for every address in `urls` that is not decided yet, so a link checker
with 30 links on 30 sites asks one question, not 30. From a command or an event the question
is a notice ("<Plugin> wants to visit 23 sites, <reason>. Allow it?", with the list of sites
shown on request); in a tool run the tool's own network question covers it. `reason` is a
short phrase (up to 120 characters) that finishes "wants to visit N sites, ...", for example
`to check they work`. The answer is kept per address, as the single-address question keeps
it, so allowed addresses fetch without asking. Resolves to one answer per entry of `urls`, in
order: `allowed`, `declined` (the writer said no), `blocked` (an address on this computer
or its local network the writer has not allowed in Settings > Plugins, or not a web
address), `unresolved` (the address's name leads nowhere), or `offline` (this computer has no
connection, so no name could be looked up). In a tool run the tool's own question covers it
and nothing is remembered, as with `fetch`. Rejects `net/invalid` for more than `MAX_NET_ACCESS_URLS` addresses, or `plugin/unavailable`. Added in
0.73.0.

#### Parameters

##### urls

`string`[]

##### reason

`string`

#### Returns

`Promise`\<[`NetAccess`](../type-aliases/NetAccess.md)[]\>

#### Example

```ts
const answers = await api.net.requestAccess(['https://example.com/a', 'https://other.org/b'], 'to check they work')
const checkable = answers.filter((answer) => answer === 'allowed').length
const offline = answers.includes('offline')
```

***

### fetch()

> **fetch**(`request`, `signal?`): `Promise`\<[`NetResponse`](NetResponse.md)\>

Defined in: [index.ts:7290](https://github.com/eristoddle/veneer/blob/fae606336595ace8ba206799b110d6d6a08e89d7/packages/api/src/index.ts#L7290)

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
