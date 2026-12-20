# Interface: NetResponse

Defined in: [index.ts:7491](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L7491)

What `api.net.fetch` resolves with: any status, since a 404 is an answer, not a failure.

## Properties

### status

> **status**: `number`

Defined in: [index.ts:7492](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L7492)

***

### ok

> **ok**: `boolean`

Defined in: [index.ts:7493](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L7493)

***

### headers

> **headers**: `Record`\<`string`, `string`\>

Defined in: [index.ts:7495](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L7495)

Response headers, names in lowercase.

***

### text

> **text**: `string`

Defined in: [index.ts:7497](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L7497)

The body as text, cut off at 5 MB. Empty when the request asked for `bytes`.

***

### data?

> `optional` **data?**: `Uint8Array`\<`ArrayBufferLike`\>

Defined in: [index.ts:7499](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L7499)

The body's bytes, when the request asked for `as: 'bytes'`.

***

### truncated

> **truncated**: `boolean`

Defined in: [index.ts:7501](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L7501)

True when the body was cut off at the limit.

***

### url

> **url**: `string`

Defined in: [index.ts:7512](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L7512)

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

Defined in: [index.ts:7523](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L7523)

True when one or more redirects were followed to reach `url`. Always false with
`redirect: 'manual'`. Added in 0.73.0.

#### Example

```ts
const response = await api.net.fetch({ url: 'http://example.com/old' })
console.log(response.redirected ? 'moved' : 'in place')
```
