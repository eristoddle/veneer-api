# Interface: MainPanel

Defined in: [index.ts:2185](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L2185)

Says a panel is the main one for a kind of project (`SurfaceContribution.mainPanel`). The kernel
draws that project's panel buttons at the top of it. Added in 0.111.0.

## Properties

### projectType

> **projectType**: `string` \| `string`[]

Defined in: [index.ts:2193](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L2193)

The project types this is the main panel for: an ID such as `jekyll/blog`, or a list of 1 to
8. A type that `extends` one of these counts.

#### Example

```ts
const projectType: string = 'jekyll/blog'
```

***

### ownButtons?

> `optional` **ownButtons?**: `string`[]

Defined in: [index.ts:2201](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L2201)

Command IDs the panel's own view already draws as buttons. The kernel leaves them off its
buttons and its More list, so nothing shows twice; the project menu still lists them.

#### Example

```ts
const ownButtons: string[] = ['jekyll:new-post']
```
