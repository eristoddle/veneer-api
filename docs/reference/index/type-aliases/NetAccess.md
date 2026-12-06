# Type Alias: NetAccess

> **NetAccess** = [`NetPermission`](NetPermission.md) \| `"unresolved"` \| `"offline"`

Defined in: [index.ts:7250](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L7250)

What `api.net.requestAccess` answers for one address: a `NetPermission`, or `unresolved` (the
address's name leads nowhere) or `offline` (this computer has no connection, so nothing could
be told). Added in 0.73.0.
