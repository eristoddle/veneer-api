# Interface: WebApi

Defined in: [index.ts:7865](https://github.com/eristoddle/veneer/blob/72125ecdcd9ac66e3bcfdd774a2a08feacd436f4/packages/api/src/index.ts#L7865)

A website in a window of its own, on a login Veneer keeps (0.82.0, AD-6, AD-11). The site runs
with no Node, no preload, and no way to reach Veneer; it has its own store per plugin and site,
so the writer signs in once by hand and stays signed in across restarts, and Settings has a
Sign out for it. The window carries a slim bar with Back, Reload, and a box to paste a sign-in
link. The plugin never sees a cookie or the page.

## Methods

### open()

> **open**(`siteId`, `url?`): `Promise`\<`void`\>

Defined in: [index.ts:7877](https://github.com/eristoddle/veneer/blob/72125ecdcd9ac66e3bcfdd774a2a08feacd436f4/packages/api/src/index.ts#L7877)

Opens the declared site's window, or brings it forward when it is open. With `url`, the window
goes there (it must be https on one of the site's `domains`); without, it stays where it is, or
opens on `start`. Rejects `web/undeclared-site` or `web/undeclared-domain`.

#### Parameters

##### siteId

`string`

##### url?

`string`

#### Returns

`Promise`\<`void`\>

#### Example

```ts
// The manifest declares: "webSites": [{ "id": "medium", "name": "Medium", "domains": ["medium.com"], "start": "https://medium.com/" }]
await api.web.open('medium', 'https://medium.com/new-story')
```
