# Interface: PluginSummary

Defined in: index.ts:6006

A read-only summary of one plugin or theme the app knows about (Epic 35). Added in 0.60.0.

## Properties

### id

> **id**: `string`

Defined in: index.ts:6008

Lowercase-hyphen ID.

***

### name

> **name**: `string`

Defined in: index.ts:6009

***

### version

> **version**: `string`

Defined in: index.ts:6010

***

### description

> **description**: `string`

Defined in: index.ts:6012

The manifest's one-line description, or an empty string.

***

### kind

> **kind**: [`PluginKind`](../type-aliases/PluginKind.md)

Defined in: index.ts:6014

`theme` for a package that contributes only themes and colors, else `plugin`.

***

### tier

> **tier**: [`PluginTier`](../type-aliases/PluginTier.md)

Defined in: index.ts:6015

***

### enabled

> **enabled**: `boolean`

Defined in: index.ts:6017

False while the writer has switched it off or it failed to load.

***

### contributions

> **contributions**: `Record`\<`string`, `number`\>

Defined in: index.ts:6019

How many of each contribution kind it declares (`commands: 3`); kinds with none are left out.
