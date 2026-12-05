# Interface: NetRequest

Defined in: [index.ts:7043](https://github.com/eristoddle/veneer/blob/c9b6f52c56f343fbe23e3a48e49f0e5939db8365/packages/api/src/index.ts#L7043)

A request for `api.net.fetch` (FR-51, AD-6).

## Properties

### url

> **url**: `string`

Defined in: [index.ts:7045](https://github.com/eristoddle/veneer/blob/c9b6f52c56f343fbe23e3a48e49f0e5939db8365/packages/api/src/index.ts#L7045)

An `http:` or `https:` address with no username or password.

***

### method?

> `optional` **method?**: `"GET"` \| `"HEAD"` \| `"POST"` \| `"PUT"` \| `"PATCH"` \| `"DELETE"`

Defined in: [index.ts:7047](https://github.com/eristoddle/veneer/blob/c9b6f52c56f343fbe23e3a48e49f0e5939db8365/packages/api/src/index.ts#L7047)

Defaults to `GET`.

***

### headers?

> `optional` **headers?**: `Record`\<`string`, `string`\>

Defined in: [index.ts:7049](https://github.com/eristoddle/veneer/blob/c9b6f52c56f343fbe23e3a48e49f0e5939db8365/packages/api/src/index.ts#L7049)

Request headers. `Cookie` and `Host` are not passed on.

***

### body?

> `optional` **body?**: `string` \| `Uint8Array`\<`ArrayBufferLike`\> \| [`NetForm`](NetForm.md)

Defined in: [index.ts:7054](https://github.com/eristoddle/veneer/blob/c9b6f52c56f343fbe23e3a48e49f0e5939db8365/packages/api/src/index.ts#L7054)

The body, for methods that take one: text, raw bytes (up to `MAX_NET_BYTES`), or a multipart
form (`{ form: [...] }`, files included, up to `MAX_NET_BYTES` in all).

***

### as?

> `optional` **as?**: `"text"` \| `"bytes"`

Defined in: [index.ts:7059](https://github.com/eristoddle/veneer/blob/c9b6f52c56f343fbe23e3a48e49f0e5939db8365/packages/api/src/index.ts#L7059)

How to read the answer: `text` (the default; `NetResponse.text`, cut off at 5 MB) or `bytes`
(`NetResponse.data`, up to `MAX_NET_BYTES`, for a downloaded file).

***

### secretHeaders?

> `optional` **secretHeaders?**: `Record`\<`string`, [`SecretHeaderUse`](../type-aliases/SecretHeaderUse.md)\>

Defined in: [index.ts:7084](https://github.com/eristoddle/veneer/blob/c9b6f52c56f343fbe23e3a48e49f0e5939db8365/packages/api/src/index.ts#L7084)

Headers whose value is a sealed secret (`contributes.secrets`, Story 44.1): header name to
`{ secret, prefix? }`. Main reads the key and sets the header to `prefix + key` as it sends,
so the plugin never holds the key. The address must be `https:` and its host (after any
redirect too) one the secret lists in `hosts`, or the call rejects `net/secret-host` and
nothing is sent. A secret with no stored value rejects `secrets/missing`. A header may not
be in both `headers` and `secretHeaders`.

`basic: true` (0.77.0) sends `Basic ` plus the base64 of the stored value instead, for a key
stored as `user:password` (a `form: 'basic'` secret); it may not be combined with `prefix`.
A secret with `writerHost` goes only to the site address the writer typed with it.

`{ oauth: name }` (0.78.0) sends `Bearer ` plus the access token of a service declared in
`contributes.oauth` and signed in with `api.oauth.signIn`, only to that service's `hosts`
(redirects too). Main refreshes the token when it is about to expire, and once more when the
service answers 401. A service the writer has not signed in to rejects `oauth/signed-out` and
nothing is sent. It may not be combined with `secret`, `prefix`, or `basic`.

`token: 'ghost-admin'` (0.83.0) on a key entry sends `prefix` plus a short-lived signed token
main makes from the stored value (a Ghost Admin API key, `id:secret`) for every request and
redirect, instead of the key itself. A stored value that is not such a key rejects
`secrets/invalid` and nothing is sent. It may not be combined with `basic` or `oauth`, and
no other token name is accepted (`net/invalid`).

***

### redirect?

> `optional` **redirect?**: `"follow"` \| `"manual"`

Defined in: [index.ts:7097](https://github.com/eristoddle/veneer/blob/c9b6f52c56f343fbe23e3a48e49f0e5939db8365/packages/api/src/index.ts#L7097)

What to do with a redirect: `follow` (the default; up to five hops, each checked) or `manual`,
which hands a 3xx answer back as it is, with its `location` header, so the plugin can follow
the chain itself and report it (a link checker). Each hop the plugin then fetches is checked
like any request, including the local-address block. Added in 0.73.0.

#### Example

```ts
const hop = await api.net.fetch({ url: 'http://example.com/old', method: 'HEAD', redirect: 'manual' })
if (hop.status >= 300 && hop.status < 400) console.log('moved to', hop.headers['location'])
```
