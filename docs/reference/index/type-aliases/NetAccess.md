# Type Alias: NetAccess

> **NetAccess** = [`NetPermission`](NetPermission.md) \| `"unresolved"` \| `"offline"`

Defined in: [index.ts:7028](https://github.com/eristoddle/veneer/blob/c6b7b8000559bd98d7da1a88cba5a9380b8b3a36/packages/api/src/index.ts#L7028)

What `api.net.requestAccess` answers for one address: a `NetPermission`, or `unresolved` (the
address's name leads nowhere) or `offline` (this computer has no connection, so nothing could
be told). Added in 0.73.0.
