# Type Alias: NetAccess

> **NetAccess** = [`NetPermission`](NetPermission.md) \| `"unresolved"` \| `"offline"`

Defined in: index.ts:7010

What `api.net.requestAccess` answers for one address: a `NetPermission`, or `unresolved` (the
address's name leads nowhere) or `offline` (this computer has no connection, so nothing could
be told). Added in 0.73.0.
