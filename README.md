# @tchryssos/slimedime-api

Request and response types, and the option lists (culture ids, place tags,
name styles), for the generator API on [slimedime.world](https://slimedime.world).
No name lists: those stay on the server.

**This repo is generated.** The source is `src/shared/api/` in slimedime,
and every change there pushes a new version here with a `v` tag. Don't
edit it or open pull requests here; they'd be overwritten.

## Install

From GitHub, pinned to a version tag:

```bash
pnpm add -D github:tchryssos/slimedime-api#v0.1.0
```

## Use

```ts
import {
  WORLD_NAMES_PATH,
  type WorldNamesRequest,
  type WorldNamesResponse,
} from '@tchryssos/slimedime-api';

const request: WorldNamesRequest = {
  seed: 'my world',
  cultures: { exclude: ['sci-fi'] },
  places: [{ count: 12 }],
};
const response = await fetch(WORLD_NAMES_PATH, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(request),
});
const names = (await response.json()) as WorldNamesResponse;
```

The API is served on slimedime's own origin, without CORS headers, so
only pages there can call it from a browser.

## Versions

Every change is a new minor version (0.1.0, 0.2.0, ...) while the API is
pre-1.0, so treat any update as possibly breaking: update the tag, then
let the type checker say what changed.
