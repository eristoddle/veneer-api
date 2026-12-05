# Interface: SecretsApi

Defined in: [index.ts:7598](https://github.com/eristoddle/veneer/blob/fae606336595ace8ba206799b110d6d6a08e89d7/packages/api/src/index.ts#L7598)

Secret storage for a plugin (Story 9.8, AD-11): a service token, an API key. Values live in the
system keychain under this plugin's own ID, so no other plugin can read them, and main never
logs them. Names are lowercase letters, digits, `.`, `_` and `-`, up to 64 characters, and a
value is up to 8,192 characters. Removing the plugin removes its secrets.

## Methods

### get()

> **get**(`name`): `Promise`\<`string` \| `null`\>

Defined in: [index.ts:7608](https://github.com/eristoddle/veneer/blob/fae606336595ace8ba206799b110d6d6a08e89d7/packages/api/src/index.ts#L7608)

The secret stored under `name`, or null. Rejects `secrets/sealed` for a sealed secret.

#### Parameters

##### name

`string`

#### Returns

`Promise`\<`string` \| `null`\>

#### Example

```ts
const token = await api.secrets.get('service-token')
if (token === null) console.log('Ask the writer for a token first')
```

***

### set()

> **set**(`name`, `value`): `Promise`\<`void`\>

Defined in: [index.ts:7619](https://github.com/eristoddle/veneer/blob/fae606336595ace8ba206799b110d6d6a08e89d7/packages/api/src/index.ts#L7619)

Stores or replaces a secret. Rejects `secrets/invalid` for a bad name or value, and
`secrets/keychain-unavailable` when the keychain refuses.

#### Parameters

##### name

`string`

##### value

`string`

#### Returns

`Promise`\<`void`\>

#### Example

```ts
const tokenTheWriterTyped = 'abc123'
await api.secrets.set('service-token', tokenTheWriterTyped)
```

***

### delete()

> **delete**(`name`): `Promise`\<`void`\>

Defined in: [index.ts:7628](https://github.com/eristoddle/veneer/blob/fae606336595ace8ba206799b110d6d6a08e89d7/packages/api/src/index.ts#L7628)

Removes a secret; one that isn't stored is ignored.

#### Parameters

##### name

`string`

#### Returns

`Promise`\<`void`\>

#### Example

```ts
await api.secrets.delete('service-token')
```

***

### has()

> **has**(`name`): `Promise`\<`boolean`\>

Defined in: [index.ts:7637](https://github.com/eristoddle/veneer/blob/fae606336595ace8ba206799b110d6d6a08e89d7/packages/api/src/index.ts#L7637)

Whether a value is stored under `name`, sealed or not, without reading it.

#### Parameters

##### name

`string`

#### Returns

`Promise`\<`boolean`\>

#### Example

```ts
if (!(await api.secrets.has('service-key'))) console.log('No key yet')
```

***

### prompt()

> **prompt**(`name`): `Promise`\<`boolean`\>

Defined in: [index.ts:7650](https://github.com/eristoddle/veneer/blob/fae606336595ace8ba206799b110d6d6a08e89d7/packages/api/src/index.ts#L7650)

Asks the writer for a sealed secret in a small window the app draws (the secret's label and
description, a masked field, Save and Cancel). The value goes straight to main and the plugin
never sees it. Resolves true when a value was saved, false when the writer cancelled. Rejects
`secrets/invalid` for a name the manifest does not seal.

#### Parameters

##### name

`string`

#### Returns

`Promise`\<`boolean`\>

#### Example

```ts
const saved = await api.secrets.prompt('service-key')
if (saved) console.log('Key stored; use it with secretHeaders')
```

***

### host()

> **host**(`name`): `Promise`\<`string` \| `null`\>

Defined in: [index.ts:7663](https://github.com/eristoddle/veneer/blob/fae606336595ace8ba206799b110d6d6a08e89d7/packages/api/src/index.ts#L7663)

The site address (a bare host name such as `example.com`) the writer typed with a
`writerHost` secret (0.77.0), so the plugin knows where to send its requests; the key itself
stays in main. Null without a stored key, or for a secret without `writerHost`. The host is
not secret.

#### Parameters

##### name

`string`

#### Returns

`Promise`\<`string` \| `null`\>

#### Example

```ts
const host = await api.secrets.host('site-key')
if (host !== null) console.log(`Sending to https://${host}/api`)
```
