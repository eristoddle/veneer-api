# Interface: CompileJoinResult

Defined in: index.ts:817

What `api.compile.join` returns. Added in 0.71.0.

## Properties

### markdown

> **markdown**: `string`

Defined in: index.ts:819

The joined markdown, ending in one newline (empty when nothing was joined).

***

### parts

> **parts**: [`CompilePart`](CompilePart.md)[]

Defined in: index.ts:821

The documents that went in, in order; one with nothing but front matter is left out.
