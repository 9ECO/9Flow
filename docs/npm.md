# 9Flow on npm

| Package | What it holds |
| --- | --- |
| `9flow` | A small launcher, the command `9flow`. Its source is in [npm/9flow](../npm/9flow). |
| `@9eco/9flow-darwin-arm64` | 9Flow.app for Macs with Apple silicon |
| `@9eco/9flow-darwin-x64` | 9Flow.app for Intel Macs |

npm installs only the app that fits the computer. There are no install scripts, because npm can block those, and nothing is downloaded from anywhere but npm. All three belong to the npm account `9eco`.

## Release a version

1. Set the new `version` in `Cargo.toml`, run `cargo check` so that `Cargo.lock` follows, and merge that into `main`.
2. Tag that commit and push the tag: `git tag v0.1.0 && git push origin v0.1.0`.
3. The [npm workflow](../.github/workflows/npm.yml) builds both apps, installs and starts them, and hands the packages to npm as staged versions.
4. Sign in to npmjs.com as `9eco`, open Staged Packages and approve them with two-factor authentication: **the two apps first, then `9flow`**. Nobody can install a version before that.

A version on npm cannot be replaced, only followed by a newer one.

## Once, before the first tag

npm accepts the workflow only for packages that exist, so the first version is staged by hand. Download the `npm-arm64` and `npm-x64` artifacts of a workflow run, then, signed in as `9eco` with npm 11.15 or later:

```bash
npm stage publish ./9eco-9flow-darwin-arm64-0.1.0.tgz --access public
npm stage publish ./9eco-9flow-darwin-x64-0.1.0.tgz --access public
npm stage publish ./9flow-0.1.0.tgz
for package in 9flow @9eco/9flow-darwin-arm64 @9eco/9flow-darwin-x64; do
  npm trust github "$package" --repo 9ECO/9Flow --file npm.yml --allow-stage-publish
done
```

The workflow then needs no npm token. Tag the first version too, once it is live: the list of parts in the app links to the source under that tag.

## Try the packages without npm

On a Mac: `scripts/bundle-mac.sh && node npm/pack.mjs && npm/smoke-test.sh`.
