# Interface: WebApi

Defined in: [index.ts:7335](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/index.ts#L7335)

A website in a window of its own, on a login Veneer keeps (0.82.0, AD-6, AD-11). The site runs
with no Node, no preload, and no way to reach Veneer; it has its own store per plugin and site,
so the writer signs in once by hand and stays signed in across restarts, and Settings has a
Sign out for it. The window carries a slim bar with Back, Reload, and a box to paste a sign-in
link. The plugin never sees a cookie or the page.

## Methods

### open()

> **open**(`siteId`, `url?`): `Promise`\<`void`\>

Defined in: [index.ts:7347](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/index.ts#L7347)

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
