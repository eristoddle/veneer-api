# Interface: NetResponse

Defined in: [index.ts:7298](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L7298)

What `api.net.fetch` resolves with: any status, since a 404 is an answer, not a failure.

## Properties

### status

> **status**: `number`

Defined in: [index.ts:7299](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L7299)

***

### ok

> **ok**: `boolean`

Defined in: [index.ts:7300](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L7300)

***

### headers

> **headers**: `Record`\<`string`, `string`\>

Defined in: [index.ts:7302](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L7302)

Response headers, names in lowercase.

***

### text

> **text**: `string`

Defined in: [index.ts:7304](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L7304)

The body as text, cut off at 5 MB. Empty when the request asked for `bytes`.

***

### data?

> `optional` **data?**: `Uint8Array`\<`ArrayBufferLike`\>

Defined in: [index.ts:7306](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L7306)

The body's bytes, when the request asked for `as: 'bytes'`.

***

### truncated

> **truncated**: `boolean`

Defined in: [index.ts:7308](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L7308)

True when the body was cut off at the limit.

***

### url

> **url**: `string`

Defined in: [index.ts:7319](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L7319)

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

Defined in: [index.ts:7330](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L7330)

True when one or more redirects were followed to reach `url`. Always false with
`redirect: 'manual'`. Added in 0.73.0.

#### Example

```ts
const response = await api.net.fetch({ url: 'http://example.com/old' })
console.log(response.redirected ? 'moved' : 'in place')
```
