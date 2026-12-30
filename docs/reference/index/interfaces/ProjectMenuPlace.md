# Interface: ProjectMenuPlace

Defined in: [index.ts:2137](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L2137)

Where a command sits for one kind of project: in that project's menu, and maybe among the few
buttons on its panel (`CommandContribution.projectMenu`). Added in 0.111.0.

## Properties

### projectType

> **projectType**: `string` \| `string`[]

Defined in: [index.ts:2146](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L2146)

The project types whose menu lists the command: an ID such as `jekyll/blog`, or a list of 1 to
8. A type that `extends` one of these counts. Any plugin's types; one no plugin offers is
ignored.

#### Example

```ts
const projectType: string[] = ['jekyll/blog', 'ghost/blog']
```

***

### group

> **group**: `string`

Defined in: [index.ts:2154](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L2154)

A lowercase-hyphen name (at most 40 characters) for the run of entries it sits with. It is
not shown: a line divides one group from the next. Use a group another plugin uses to join it.

#### Example

```ts
const group: string = 'links'
```

***

### order?

> `optional` **order?**: `number`

Defined in: [index.ts:2162](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L2162)

Where it sits: a whole number from 0 to 9999, lower first; 9000 when left out. A group stands
where its lowest entry does. Panel buttons keep this order.

#### Example

```ts
const order: number = 310
```

***

### panel?

> `optional` **panel?**: `boolean`

Defined in: [index.ts:2170](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L2170)

True to ask for a button on the project's panel. A panel shows four at most: when the menu
holds more than the buttons, the first three by order and a More button.

#### Example

```ts
const panel: boolean = true
```

***

### label?

> `optional` **label?**: `string`

Defined in: [index.ts:2178](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L2178)

The button's words on the panel, when the command's title is too long for a narrow one: 1 to
20 characters. The menu always shows the title.

#### Example

```ts
const label: string = 'Link Check'
```
