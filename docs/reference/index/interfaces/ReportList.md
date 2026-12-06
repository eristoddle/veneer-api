# Interface: ReportList

Defined in: [index.ts:7657](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/index.ts#L7657)

What `api.reports.list` returns for one document.

## Properties

### entries

> `readonly` **entries**: [`ReportEntry`](ReportEntry.md)[]

Defined in: [index.ts:7659](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/index.ts#L7659)

This document's reports, newest first.

***

### totalBytes

> `readonly` **totalBytes**: `number`

Defined in: [index.ts:7661](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/index.ts#L7661)

The bytes all of this plugin's reports take in the project, for a "Reports take 3 MB" line.
