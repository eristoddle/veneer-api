# Interface: PrompterView

Defined in: [index.ts:3010](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L3010)

A teleprompter (Epic 84, 0.86.0): large type on the page that the kernel scrolls by itself, at a
speed set in words a minute, with a countdown, a reading band, and kernel-drawn buttons (play,
pause, slower, faster, smaller, bigger, mirror, back to start, full screen, close). It is allowed
only on a page surface (`side: "page"`); on any other surface `setView` throws `plugin/bad-view`.
The kernel draws it in the page font and the theme's page colors, and with Reduce Motion it
steps a line at a time. Speed, size, and mirror the writer sets stay for the session; each open
starts at `wordsPerMinute` unless the writer changed it. Up to 2,000 blocks and 300,000
characters; `wordsPerMinute` from 60 to 300; `startAt` is the ID of the block to begin at.

## Example

```ts
api.surfaces.setView('my-plugin:prompter', {
  kind: 'prompter',
  wordsPerMinute: 150,
  blocks: [
    { id: 'hook', label: 'Hook', text: 'I had three notes apps and I trusted none of them.' },
    { id: 'turn', text: 'So I deleted two.' }
  ]
})
await api.surfaces.show('my-plugin:prompter')
```

## Properties

### kind

> **kind**: `"prompter"`

Defined in: [index.ts:3011](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L3011)

***

### blocks

> **blocks**: [`PrompterBlock`](PrompterBlock.md)[]

Defined in: [index.ts:3012](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L3012)

***

### wordsPerMinute

> **wordsPerMinute**: `number`

Defined in: [index.ts:3013](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L3013)

***

### startAt?

> `optional` **startAt?**: `string`

Defined in: [index.ts:3014](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L3014)
