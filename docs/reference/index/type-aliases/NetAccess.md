# Type Alias: NetAccess

> **NetAccess** = [`NetPermission`](NetPermission.md) \| `"unresolved"` \| `"offline"`

Defined in: [index.ts:7028](https://github.com/eristoddle/veneer/blob/058f75cca8ca9435ba2615f5a23659d965a67a2b/packages/api/src/index.ts#L7028)

What `api.net.requestAccess` answers for one address: a `NetPermission`, or `unresolved` (the
address's name leads nowhere) or `offline` (this computer has no connection, so nothing could
be told). Added in 0.73.0.
