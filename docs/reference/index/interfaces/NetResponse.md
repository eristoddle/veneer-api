# Interface: NetResponse

Defined in: [index.ts:7668](https://github.com/eristoddle/veneer/blob/eda187db598e1daebce509a56621e66c8fdb0ff3/packages/api/src/index.ts#L7668)

What `api.net.fetch` resolves with: any status, since a 404 is an answer, not a failure.

## Properties

### status

> **status**: `number`

Defined in: [index.ts:7669](https://github.com/eristoddle/veneer/blob/eda187db598e1daebce509a56621e66c8fdb0ff3/packages/api/src/index.ts#L7669)

***

### ok

> **ok**: `boolean`

Defined in: [index.ts:7670](https://github.com/eristoddle/veneer/blob/eda187db598e1daebce509a56621e66c8fdb0ff3/packages/api/src/index.ts#L7670)

***

### headers

> **headers**: `Record`\<`string`, `string`\>

Defined in: [index.ts:7672](https://github.com/eristoddle/veneer/blob/eda187db598e1daebce509a56621e66c8fdb0ff3/packages/api/src/index.ts#L7672)

Response headers, names in lowercase.

***

### text

> **text**: `string`

Defined in: [index.ts:7674](https://github.com/eristoddle/veneer/blob/eda187db598e1daebce509a56621e66c8fdb0ff3/packages/api/src/index.ts#L7674)

The body as text, cut off at 5 MB. Empty when the request asked for `bytes`.

***

### data?

> `optional` **data?**: `Uint8Array`\<`ArrayBufferLike`\>

Defined in: [index.ts:7676](https://github.com/eristoddle/veneer/blob/eda187db598e1daebce509a56621e66c8fdb0ff3/packages/api/src/index.ts#L7676)

The body's bytes, when the request asked for `as: 'bytes'`.

***

### truncated

> **truncated**: `boolean`

Defined in: [index.ts:7678](https://github.com/eristoddle/veneer/blob/eda187db598e1daebce509a56621e66c8fdb0ff3/packages/api/src/index.ts#L7678)

True when the body was cut off at the limit.

***

### url

> **url**: `string`

Defined in: [index.ts:7689](https://github.com/eristoddle/veneer/blob/eda187db598e1daebce509a56621e66c8fdb0ff3/packages/api/src/index.ts#L7689)

The address the answer came from: the request's own address, or the last one after redirects
were followed. Added in 0.73.0.

#### Example

```ts
const response = await api.net.fetch({ url: 'http://example.com/old' })
if (response.redirected) console.log('now lives at', response.url)
```

***

### redirected

> **redirected**: `boolean`

Defined in: [index.ts:7700](https://github.com/eristoddle/veneer/blob/eda187db598e1daebce509a56621e66c8fdb0ff3/packages/api/src/index.ts#L7700)

True when one or more redirects were followed to reach `url`. Always false with
`redirect: 'manual'`. Added in 0.73.0.

#### Example

```ts
const response = await api.net.fetch({ url: 'http://example.com/old' })
console.log(response.redirected ? 'moved' : 'in place')
```
