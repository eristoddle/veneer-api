# Interface: NetResponse

Defined in: [index.ts:7089](https://github.com/eristoddle/veneer/blob/058f75cca8ca9435ba2615f5a23659d965a67a2b/packages/api/src/index.ts#L7089)

What `api.net.fetch` resolves with: any status, since a 404 is an answer, not a failure.

## Properties

### status

> **status**: `number`

Defined in: [index.ts:7090](https://github.com/eristoddle/veneer/blob/058f75cca8ca9435ba2615f5a23659d965a67a2b/packages/api/src/index.ts#L7090)

***

### ok

> **ok**: `boolean`

Defined in: [index.ts:7091](https://github.com/eristoddle/veneer/blob/058f75cca8ca9435ba2615f5a23659d965a67a2b/packages/api/src/index.ts#L7091)

***

### headers

> **headers**: `Record`\<`string`, `string`\>

Defined in: [index.ts:7093](https://github.com/eristoddle/veneer/blob/058f75cca8ca9435ba2615f5a23659d965a67a2b/packages/api/src/index.ts#L7093)

Response headers, names in lowercase.

***

### text

> **text**: `string`

Defined in: [index.ts:7095](https://github.com/eristoddle/veneer/blob/058f75cca8ca9435ba2615f5a23659d965a67a2b/packages/api/src/index.ts#L7095)

The body as text, cut off at 5 MB. Empty when the request asked for `bytes`.

***

### data?

> `optional` **data?**: `Uint8Array`\<`ArrayBufferLike`\>

Defined in: [index.ts:7097](https://github.com/eristoddle/veneer/blob/058f75cca8ca9435ba2615f5a23659d965a67a2b/packages/api/src/index.ts#L7097)

The body's bytes, when the request asked for `as: 'bytes'`.

***

### truncated

> **truncated**: `boolean`

Defined in: [index.ts:7099](https://github.com/eristoddle/veneer/blob/058f75cca8ca9435ba2615f5a23659d965a67a2b/packages/api/src/index.ts#L7099)

True when the body was cut off at the limit.

***

### url

> **url**: `string`

Defined in: [index.ts:7110](https://github.com/eristoddle/veneer/blob/058f75cca8ca9435ba2615f5a23659d965a67a2b/packages/api/src/index.ts#L7110)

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

Defined in: [index.ts:7121](https://github.com/eristoddle/veneer/blob/058f75cca8ca9435ba2615f5a23659d965a67a2b/packages/api/src/index.ts#L7121)

True when one or more redirects were followed to reach `url`. Always false with
`redirect: 'manual'`. Added in 0.73.0.

#### Example

```ts
const response = await api.net.fetch({ url: 'http://example.com/old' })
console.log(response.redirected ? 'moved' : 'in place')
```
