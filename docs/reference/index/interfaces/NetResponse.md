# Interface: NetResponse

Defined in: [index.ts:6973](https://github.com/eristoddle/veneer/blob/0e7624310b80156da0b3398190bb60529718f2e1/packages/api/src/index.ts#L6973)

What `api.net.fetch` resolves with: any status, since a 404 is an answer, not a failure.

## Properties

### status

> **status**: `number`

Defined in: [index.ts:6974](https://github.com/eristoddle/veneer/blob/0e7624310b80156da0b3398190bb60529718f2e1/packages/api/src/index.ts#L6974)

***

### ok

> **ok**: `boolean`

Defined in: [index.ts:6975](https://github.com/eristoddle/veneer/blob/0e7624310b80156da0b3398190bb60529718f2e1/packages/api/src/index.ts#L6975)

***

### headers

> **headers**: `Record`\<`string`, `string`\>

Defined in: [index.ts:6977](https://github.com/eristoddle/veneer/blob/0e7624310b80156da0b3398190bb60529718f2e1/packages/api/src/index.ts#L6977)

Response headers, names in lowercase.

***

### text

> **text**: `string`

Defined in: [index.ts:6979](https://github.com/eristoddle/veneer/blob/0e7624310b80156da0b3398190bb60529718f2e1/packages/api/src/index.ts#L6979)

The body as text, cut off at 5 MB. Empty when the request asked for `bytes`.

***

### data?

> `optional` **data?**: `Uint8Array`\<`ArrayBufferLike`\>

Defined in: [index.ts:6981](https://github.com/eristoddle/veneer/blob/0e7624310b80156da0b3398190bb60529718f2e1/packages/api/src/index.ts#L6981)

The body's bytes, when the request asked for `as: 'bytes'`.

***

### truncated

> **truncated**: `boolean`

Defined in: [index.ts:6983](https://github.com/eristoddle/veneer/blob/0e7624310b80156da0b3398190bb60529718f2e1/packages/api/src/index.ts#L6983)

True when the body was cut off at the limit.

***

### url

> **url**: `string`

Defined in: [index.ts:6994](https://github.com/eristoddle/veneer/blob/0e7624310b80156da0b3398190bb60529718f2e1/packages/api/src/index.ts#L6994)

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

Defined in: [index.ts:7005](https://github.com/eristoddle/veneer/blob/0e7624310b80156da0b3398190bb60529718f2e1/packages/api/src/index.ts#L7005)

True when one or more redirects were followed to reach `url`. Always false with
`redirect: 'manual'`. Added in 0.73.0.

#### Example

```ts
const response = await api.net.fetch({ url: 'http://example.com/old' })
console.log(response.redirected ? 'moved' : 'in place')
```
