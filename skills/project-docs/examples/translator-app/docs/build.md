# Build and Packaging

Run these commands in the directory containing the [package manifest](../package.json), using Node.js 20 or later and npm.

```sh
npm ci
npm pack
tar -tzf translator-history-0.1.0.tgz
```

`npm ci` installs the [locked dependencies](../npm-shrinkwrap.json). Before creating the archive, npm's `prepack` hook runs `npm test`. To run just the [history regression checks](../test/history.test.mjs), use `npm test`.

The local handoff is `translator-history-0.1.0.tgz` in the working directory. Check that the archive includes the history module, theme, manifest and lockfile. Extract it into an empty directory and open `package/README.md`. Follow its links to the build guide, documentation index and contributor instructions. From the extracted `package/` directory, run `npm ci` and `npm test` to verify the handoff.

The consuming application imports the history module and resolves the stylesheet's package import. The [delivery results](changes/2026/2026-11-20-R-024-bulk-delete/result.md) give the scope of feature acceptance.
