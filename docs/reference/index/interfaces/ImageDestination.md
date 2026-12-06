# Interface: ImageDestination

Defined in: [index.ts:5200](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L5200)

A folder a plugin picks for an image (Story 17.2). `folder` is relative, with `/` separators,
under `base`: `'project'` is the project root; `'site'` is the project's site root, and the
link is written in site-root form (`/images/2026/x.png`). Main checks that the folder stays
inside that base (AD-6); a folder outside it is refused with a notice and the image is saved
the usual way.

## Properties

### folder

> **folder**: `string`

Defined in: [index.ts:5201](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L5201)

***

### base

> **base**: `"project"` \| `"site"`

Defined in: [index.ts:5202](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L5202)
