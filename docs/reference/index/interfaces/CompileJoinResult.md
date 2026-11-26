# Interface: CompileJoinResult

Defined in: [index.ts:817](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/index.ts#L817)

What `api.compile.join` returns. Added in 0.71.0.

## Properties

### markdown

> **markdown**: `string`

Defined in: [index.ts:819](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/index.ts#L819)

The joined markdown, ending in one newline (empty when nothing was joined).

***

### parts

> **parts**: [`CompilePart`](CompilePart.md)[]

Defined in: [index.ts:821](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/index.ts#L821)

The documents that went in, in order; one with nothing but front matter is left out.
