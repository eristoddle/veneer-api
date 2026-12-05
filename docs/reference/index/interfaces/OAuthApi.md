# Interface: OAuthApi

Defined in: [index.ts:7659](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L7659)

Sign in to a service declared in `contributes.oauth` (0.78.0, AD-6, AD-11). Veneer runs the
whole flow in main: the system browser opens the consent page, main receives the code on a
loopback port, checks `state` and PKCE, and keeps the tokens sealed in the system keychain.
The plugin never sees a token, a client secret, or a code; it sends requests with an `oauth`
entry in `NetRequest.secretHeaders`. Removing the plugin removes its sign-ins.

## Methods

### signIn()

> **signIn**(`name`, `options?`): `Promise`\<`boolean`\>

Defined in: [index.ts:7672](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L7672)

Signs in to `name`. With no client stored (or `newClient`), Veneer first asks the writer for
the client ID and secret in its own prompt. Resolves true when signed in, false when the
writer cancels or does not finish within five minutes. Rejects `oauth/unknown` for a name the
manifest does not declare, and `oauth/failed` (the service's error code, never a token) when
the service refuses.

#### Parameters

##### name

`string`

##### options?

[`OAuthSignInOptions`](OAuthSignInOptions.md)

#### Returns

`Promise`\<`boolean`\>

#### Example

```ts
if (await api.oauth.signIn('google')) console.log('Signed in to Google')
```

***

### status()

> **status**(`name`): `Promise`\<[`OAuthStatus`](../type-aliases/OAuthStatus.md)\>

Defined in: [index.ts:7682](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L7682)

Whether the writer has stored a client for `name` and is signed in.

#### Parameters

##### name

`string`

#### Returns

`Promise`\<[`OAuthStatus`](../type-aliases/OAuthStatus.md)\>

#### Example

```ts
const status = await api.oauth.status('google')
if (status !== 'signed-in') console.log('Sign in first')
```

***

### signOut()

> **signOut**(`name`): `Promise`\<`void`\>

Defined in: [index.ts:7692](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L7692)

Signs out: the tokens are deleted (and revoked at the service when the manifest gives a
`revokeUrl`). The stored client stays.

#### Parameters

##### name

`string`

#### Returns

`Promise`\<`void`\>

#### Example

```ts
await api.oauth.signOut('google')
```
