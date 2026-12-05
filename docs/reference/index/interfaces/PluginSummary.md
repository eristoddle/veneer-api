# Interface: PluginSummary

Defined in: [index.ts:6098](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L6098)

A read-only summary of one plugin or theme the app knows about (Epic 35). Added in 0.60.0.

## Properties

### id

> **id**: `string`

Defined in: [index.ts:6100](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L6100)

Lowercase-hyphen ID.

***

### name

> **name**: `string`

Defined in: [index.ts:6101](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L6101)

***

### version

> **version**: `string`

Defined in: [index.ts:6102](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L6102)

***

### description

> **description**: `string`

Defined in: [index.ts:6104](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L6104)

The manifest's one-line description, or an empty string.

***

### kind

> **kind**: [`PluginKind`](../type-aliases/PluginKind.md)

Defined in: [index.ts:6106](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L6106)

`theme` for a package that contributes only themes and colors, else `plugin`.

***

### tier

> **tier**: [`PluginTier`](../type-aliases/PluginTier.md)

Defined in: [index.ts:6107](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L6107)

***

### enabled

> **enabled**: `boolean`

Defined in: [index.ts:6109](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L6109)

False while the writer has switched it off or it failed to load.

***

### contributions

> **contributions**: `Record`\<`string`, `number`\>

Defined in: [index.ts:6111](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L6111)

How many of each contribution kind it declares (`commands: 3`); kinds with none are left out.
