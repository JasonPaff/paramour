# @paramour-js/next

## 1.0.0

### Major Changes

- [#65](https://github.com/JasonPaff/paramour/pull/65) [`1ff43d2`](https://github.com/JasonPaff/paramour/commit/1ff43d21a7be809fd9aadc296a7b5384049d520e) Thanks [@JasonPaff](https://github.com/JasonPaff)! - First stable release. From here on, semver applies as the [Stability & versioning page](https://paramour.dev/docs/reference/stability) describes, and breaking changes wait for 2.0. The packages now require each other at `^1.0.0`, so upgrade them together. Any other changes to this package since 0.11.3 are listed with this entry.

### Patch Changes

- [#92](https://github.com/JasonPaff/paramour/pull/92) [`6b14325`](https://github.com/JasonPaff/paramour/commit/6b143254a85d27d56002dce1d39946e63a15b30d) Thanks [@JasonPaff](https://github.com/JasonPaff)! - The bundled agent skill explains how to read params and search params with Next's Cache Components on, which is the default in new `create-next-app` projects. A page that reads its URL needs a `loading.tsx` or its own `<Suspense>`, or `next build` fails. Run `npx paramour skills` to update an installed copy.

- [#84](https://github.com/JasonPaff/paramour/pull/84) [`6b8985b`](https://github.com/JasonPaff/paramour/commit/6b8985b26f0f146b1633010ba140b1c2643ef9b4) Thanks [@JasonPaff](https://github.com/JasonPaff)! - `withTypedRoutes` no longer generates routes or starts the dev watcher in Next's telemetry flush, the process `next dev` starts when it stops. The flush loads `next.config` in the dev phase only to read `distDir`. paramour used to regenerate `paramour-env.d.ts` there and take the watcher lock. A `next dev` started while the flush was still running logged `paramour: watcher already running (pid N); taking over when it exits`.

- [#81](https://github.com/JasonPaff/paramour/pull/81) [`34d0054`](https://github.com/JasonPaff/paramour/commit/34d0054ba506969ac641726a971de6cbbffa15a9) Thanks [@JasonPaff](https://github.com/JasonPaff)! - The `withTypedRoutes` dev watcher no longer keeps a process alive. Next also loads `next.config` in short-lived processes, such as the telemetry flush it starts when `next dev` stops. That process waited for the watcher forever and kept the watcher lock, so every later `next dev` logged `paramour: watcher already running (pid N)` and did not regenerate route types when routes changed. The flush process now exits normally and releases the lock. Also, when `next dev` finds the lock held by another live process, it now takes over the watcher as soon as that process exits, instead of running without a watcher for the whole session.

- [#71](https://github.com/JasonPaff/paramour/pull/71) [`2e4a142`](https://github.com/JasonPaff/paramour/commit/2e4a142920fc38b5928011deb319d550307f6db1) Thanks [@JasonPaff](https://github.com/JasonPaff)! - `paramour init` keeps the line endings of the files it edits. In a CRLF checkout (git `core.autocrlf=true`), it used to report "updated paramour section" for an unchanged `AGENTS.md`/`CLAUDE.md` section and leave the file with mixed CRLF and LF line endings. It also rewrote a CRLF `package.json` or `next.config` entirely in LF. It now recognizes its own section regardless of line endings, and writes each edit using the file's existing line ending. Wrapping `next.config` also no longer drops the file's final newline.

- [#70](https://github.com/JasonPaff/paramour/pull/70) [`5c25ee5`](https://github.com/JasonPaff/paramour/commit/5c25ee567a64012c07cab9b2a6766a72105f1dc3) Thanks [@JasonPaff](https://github.com/JasonPaff)! - The automatic route-definition scan in `paramour list` and `paramour doctor` no longer loads test files (`*.test.*`, `*.spec.*`, and files under `__tests__/`). A test that mentions `defineAppRoute` used to be evaluated outside its test runner, which ran its top-level `describe`/`it` calls and any setup side effects. Explicit `routeFiles` globs are unchanged and can still name test files.

- [#69](https://github.com/JasonPaff/paramour/pull/69) [`9d26444`](https://github.com/JasonPaff/paramour/commit/9d2644487d6de5c4e6238524f71e7b604e504bbd) Thanks [@JasonPaff](https://github.com/JasonPaff)! - `paramour list` and `paramour doctor` now resolve tsconfig `paths` aliases when they load route definitions, following `extends` and `baseUrl`. A definition that imports shared codecs through an alias such as `@/lib/codecs` (the `create-next-app` default) used to fail to load and show up as "filesystem only". A module that still fails to load is now reported on one line, without Node's multi-line "Require stack".

## 1.0.0-rc.4

## 1.0.0-rc.3

### Patch Changes

- [#84](https://github.com/JasonPaff/paramour/pull/84) [`6b8985b`](https://github.com/JasonPaff/paramour/commit/6b8985b26f0f146b1633010ba140b1c2643ef9b4) Thanks [@JasonPaff](https://github.com/JasonPaff)! - `withTypedRoutes` no longer generates routes or starts the dev watcher in Next's telemetry flush, the process `next dev` starts when it stops. The flush loads `next.config` in the dev phase only to read `distDir`. paramour used to regenerate `paramour-env.d.ts` there and take the watcher lock. A `next dev` started while the flush was still running logged `paramour: watcher already running (pid N); taking over when it exits`.

- [#81](https://github.com/JasonPaff/paramour/pull/81) [`34d0054`](https://github.com/JasonPaff/paramour/commit/34d0054ba506969ac641726a971de6cbbffa15a9) Thanks [@JasonPaff](https://github.com/JasonPaff)! - The `withTypedRoutes` dev watcher no longer keeps a process alive. Next also loads `next.config` in short-lived processes, such as the telemetry flush it starts when `next dev` stops. That process waited for the watcher forever and kept the watcher lock, so every later `next dev` logged `paramour: watcher already running (pid N)` and did not regenerate route types when routes changed. The flush process now exits normally and releases the lock. Also, when `next dev` finds the lock held by another live process, it now takes over the watcher as soon as that process exits, instead of running without a watcher for the whole session.

## 1.0.0-rc.2

## 1.0.0-rc.1

### Patch Changes

- [#71](https://github.com/JasonPaff/paramour/pull/71) [`2e4a142`](https://github.com/JasonPaff/paramour/commit/2e4a142920fc38b5928011deb319d550307f6db1) Thanks [@JasonPaff](https://github.com/JasonPaff)! - `paramour init` keeps the line endings of the files it edits. In a CRLF checkout (git `core.autocrlf=true`), it used to report "updated paramour section" for an unchanged `AGENTS.md`/`CLAUDE.md` section and leave the file with mixed CRLF and LF line endings. It also rewrote a CRLF `package.json` or `next.config` entirely in LF. It now recognizes its own section regardless of line endings, and writes each edit using the file's existing line ending. Wrapping `next.config` also no longer drops the file's final newline.

- [#70](https://github.com/JasonPaff/paramour/pull/70) [`5c25ee5`](https://github.com/JasonPaff/paramour/commit/5c25ee567a64012c07cab9b2a6766a72105f1dc3) Thanks [@JasonPaff](https://github.com/JasonPaff)! - The automatic route-definition scan in `paramour list` and `paramour doctor` no longer loads test files (`*.test.*`, `*.spec.*`, and files under `__tests__/`). A test that mentions `defineAppRoute` used to be evaluated outside its test runner, which ran its top-level `describe`/`it` calls and any setup side effects. Explicit `routeFiles` globs are unchanged and can still name test files.

- [#69](https://github.com/JasonPaff/paramour/pull/69) [`9d26444`](https://github.com/JasonPaff/paramour/commit/9d2644487d6de5c4e6238524f71e7b604e504bbd) Thanks [@JasonPaff](https://github.com/JasonPaff)! - `paramour list` and `paramour doctor` now resolve tsconfig `paths` aliases when they load route definitions, following `extends` and `baseUrl`. A definition that imports shared codecs through an alias such as `@/lib/codecs` (the `create-next-app` default) used to fail to load and show up as "filesystem only". A module that still fails to load is now reported on one line, without Node's multi-line "Require stack".

## 1.0.0-rc.0

### Major Changes

- [#65](https://github.com/JasonPaff/paramour/pull/65) [`1ff43d2`](https://github.com/JasonPaff/paramour/commit/1ff43d21a7be809fd9aadc296a7b5384049d520e) Thanks [@JasonPaff](https://github.com/JasonPaff)! - 1.0 release candidate. The public API is frozen: from 1.0 on, semver applies as the Stability & versioning page describes, and breaking changes wait for 2.0. This release adds no changes beyond 0.11.3. Install it with the `rc` dist-tag (`npm install paramour@rc`) and report anything that should change before 1.0.0 final.

## 0.11.3

### Patch Changes

- [#63](https://github.com/JasonPaff/paramour/pull/63) [`e3bcc09`](https://github.com/JasonPaff/paramour/commit/e3bcc09cb3f0c2d5ba2ebe68e496312609bdbb12) Thanks [@JasonPaff](https://github.com/JasonPaff)! - `paramour doctor` no longer tells you to remove a correct `trailingSlash: true` from a route definition when it misreads `next.config`. The static reader used to treat two config shapes as `trailingSlash: false`: a plugin call that takes options before the config (`withPlugin(options, config)`), and a config object changed after its declaration (`config.trailingSlash = true` under an `if`, `Object.assign(config, …)`, `delete`, a reassignment, or `module.exports` assigned more than once). It now treats both as unknown and skips the trailing slash check, as it already does for a config function. Single-argument wrappers such as `withTypedRoutes(config)` and curried `withPlugin(options)(config)` are still read.

## 0.11.2

## 0.11.1

### Patch Changes

- [#59](https://github.com/JasonPaff/paramour/pull/59) [`88aafff`](https://github.com/JasonPaff/paramour/commit/88aafff233557b31a10649e9aa24af186847a4c3) Thanks [@JasonPaff](https://github.com/JasonPaff)! - `@paramour-js/next/app` now loads under Node's ESM resolver. It imported the bare `next/navigation`, which Node cannot resolve because `next` publishes no `exports` map, so any Vitest test rendering a component that used the app hooks failed with `ERR_MODULE_NOT_FOUND` unless `@paramour-js/next` was listed in `server.deps.inline`. The entry now imports `next/navigation.js`, as the pages entry already imports `next/router.js`; bundled builds resolve to the same module. The testing guide also covers setting `__NEXT_TRAILING_SLASH` so `<Link>` keeps the slash from `trailingSlash: true` routes in tests.

- [#58](https://github.com/JasonPaff/paramour/pull/58) [`dd1d767`](https://github.com/JasonPaff/paramour/commit/dd1d767dd8924ad5e97573a606bd9a4644bbde7a) Thanks [@JasonPaff](https://github.com/JasonPaff)! - Line endings are no longer drift. `withTypedRoutes({ strict: true })` and `paramour check` compared `paramour-env.d.ts` byte for byte, so a Windows checkout with `core.autocrlf=true` (CRLF on disk, LF generated) failed every strict build and every `check`, and the no-op regeneration left the file modified in `git status`. Both now compare with CRLF and LF treated as equal, and a file that differs only in line endings is left untouched.

## 0.11.0

### Minor Changes

- [#55](https://github.com/JasonPaff/paramour/pull/55) [`66d7f5e`](https://github.com/JasonPaff/paramour/commit/66d7f5ee40cca12fbc45a9b0d263c8c45a31b383) Thanks [@JasonPaff](https://github.com/JasonPaff)! - `paramour doctor` gains a warn-level `trailing slash` check: it lists each route definition whose `trailingSlash` option disagrees with `trailingSlash` in `next.config`. It reports only when definitions exist and the config value can be read statically.

## 0.10.0

## 0.9.0

### Minor Changes

- [#47](https://github.com/JasonPaff/paramour/pull/47) [`11738eb`](https://github.com/JasonPaff/paramour/commit/11738ebe290179e8d75ca0ccbbd8cda133548602) Thanks [@JasonPaff](https://github.com/JasonPaff)! - **Breaking — 1.0 API freeze, part 2: packaging and wiring.**

  - **`paramour` is now a peer dependency** of `@paramour-js/next`, `@paramour-js/nuqs` and `@paramour-js/devtools-panel`. Previously next and nuqs had an exact-pinned regular dependency, which could give an app two copies of core. That broke `ParamourRegister` augmentation and the `Href` brand. Install `paramour` alongside them; the setup docs already say to.
  - **`withTypedRoutes` reads `paramour.config.*`**, the same file the CLI reads. `appDir`, `pagesDir` and `outFile` now apply to `next dev`/`next build` too, so the wrapper and `paramour generate` always write the same artifact. The `outFile` option is removed from `WithTypedRoutesOptions`, which is now just `{ strict? }`; set `outFile` in the config file instead. Next's own `pageExtensions` still decides what counts as a page inside Next. The wrapper warns once if the config file lists different extensions, and a malformed config file throws during config evaluation.
  - **`@paramour-js/next/devtools-seam` declares only types**, so a value import through the types-only entry can no longer type-check. The seam contract is covered by semver. `ParamourObservationBase` is exported. `ParamourHookId` and the observation kinds are documented as open unions, so consumers should keep a default branch.
  - **`RouteCollisionError` extends `ParamourError`**, with a cross-copy `instanceof` brand and a literal `name`.
  - **`paramour doctor`** now checks that `paramour` and `@paramour-js/next` have the same version, since the packages release in lockstep.

- [#46](https://github.com/JasonPaff/paramour/pull/46) [`2c857fa`](https://github.com/JasonPaff/paramour/commit/2c857fac3bbd13152726e01283487271b758590d) Thanks [@JasonPaff](https://github.com/JasonPaff)! - **Breaking — 1.0 API freeze, part 1: types and naming.** These changes settle the public type surface before 1.0.

  - **`InferRouteSearch<R>`** (new) is the route-level twin of `InferRouteParams<R>`. Hook signatures, `standardSearchSchema` (`StandardSearchSchema<R>` now takes the route) and the docs use it, so no public signature mentions a route's internal `~search` member anymore. The `~`-prefixed members are documented as outside semver.
  - **Search type helpers renamed.** `InferSearchInput` / `InferSearchOutput` now accept any `search:` slot (a codec map or `rawSearch`). `SearchOutputOf` is removed; use `InferSearchOutput`. `OutputOf` is renamed to `InferCodecOutput`. `RoutePropsInput` / `ParamsPropsInput` / `SearchPropsInput` are renamed to `RoutePropsLike` / `ParamsPropsLike` / `SearchPropsLike`.
  - **`RouteConfig` and `SearchSlot` are exported**, so generic wrappers around `defineAppRoute` / `definePagesRoute` can be written.
  - **Search functions take a route or a config.** `decodeSearch`, `safeDecodeSearch`, `encodeSearch` and `searchToString` accept either one. `decodeSearch`'s `routePath` third argument is removed; pass the route instead, and its path anchors the error.
  - **`SafeResult<T, E>`** gains an error parameter. Params-only surfaces (`safeParseParams`, `safeDecodeParams`, `useRouteParams`) are typed `SafeResult<T, ParamsDecodeError>`, and search-only surfaces use `SearchDecodeError`. `RouterResult<T, E>` follows. Every error class now has a literal `name` (for example `"SearchDecodeError"`) that survives minification. This also makes the two decode errors structurally distinct.
  - **`AnyCodec<Out>`** can be narrowed to one output type. Only `Codec`'s first type parameter is public API; the type-state parameters after it may change in minor releases.
  - **`p.custom` can no longer impersonate built-ins.** Its `kind` is always `"custom"`, and its `label` is reported separately as `CodecDescription.label`. `kind` is now a `CodecKind` union.
  - **`parseValue`** moves from `paramour/internal` to the main entry point, alongside `serializeValue`. `paramour/internal` is now covered by semver within a major.
  - `ParseError`'s `selfDescribing` flag and constructor option are now internal.

## 0.8.0

### Patch Changes

- Updated dependencies []:
  - paramour@0.8.0

## 0.7.0

### Minor Changes

- [#41](https://github.com/JasonPaff/paramour/pull/41) [`5f348a7`](https://github.com/JasonPaff/paramour/commit/5f348a7cdee69a5e29903ecd5ec17372a4898bf0) Thanks [@JasonPaff](https://github.com/JasonPaff)! - Lockstep versioning: all published packages now share one version via a changesets fixed group and release together. The devtools package is renamed from `@paramour-js/devtools` to `@paramour-js/devtools-panel` — the old name's version history (1.0.0–6.0.0, the product of a peer-range bump loop) is retired and the old package is deprecated/unpublished on npm. Its peer ranges on `paramour` and `@paramour-js/next` are now wide static ranges (`>=0.6.0`); the same-version releases of the fixed group are the actual compatibility contract.

### Patch Changes

- Updated dependencies [[`5f348a7`](https://github.com/JasonPaff/paramour/commit/5f348a7cdee69a5e29903ecd5ec17372a4898bf0)]:
  - paramour@0.7.0

## 0.5.0

### Minor Changes

- [#38](https://github.com/JasonPaff/paramour/pull/38) [`edcb3cf`](https://github.com/JasonPaff/paramour/commit/edcb3cfd5572081ad83b3be9ef888bc93637bdd4) Thanks [@JasonPaff](https://github.com/JasonPaff)! - Ship a bundled Agent Skills–format skill (`skills/paramour/`: SKILL.md router plus setup/migration/authoring/reference files) and a new `paramour skills` command that installs it into each detected agent tool's skills directory (`.agents/`, `.claude/`, `.codex/`, `.cursor/`, portable fallback), stamping installs with a `.paramour-skills.json` content-hash manifest so re-syncs never overwrite local edits without `--force`. `skills --check` verifies freshness for CI (exit 1 on missing/stale), `paramour doctor` gains a warn-level skills staleness check, and `paramour init` auto-installs skills when agent tooling is detected (`--no-skills` opts out).

- [#38](https://github.com/JasonPaff/paramour/pull/38) [`edcb3cf`](https://github.com/JasonPaff/paramour/commit/edcb3cfd5572081ad83b3be9ef888bc93637bdd4) Thanks [@JasonPaff](https://github.com/JasonPaff)! - `paramour init` gains a sixth step: append a marker-delimited (`<!-- paramour:start -->` … `<!-- paramour:end -->`) paramour section to an existing `AGENTS.md` (or, failing that, `CLAUDE.md`), pointing agents at the installed skill and the generate/check/list verify loop. Append-only — init never creates the file (a root `AGENTS.md` is a skills-detection signal); re-runs refresh the section in place without touching surrounding prose; `--no-agents-md` opts out.

### Patch Changes

- [#38](https://github.com/JasonPaff/paramour/pull/38) [`edcb3cf`](https://github.com/JasonPaff/paramour/commit/edcb3cfd5572081ad83b3be9ef888bc93637bdd4) Thanks [@JasonPaff](https://github.com/JasonPaff)! - Pin the bundled agent skill's load-bearing facts to their sources with a CI drift test: barrel export/type rosters, `@paramour-js/next` entry-point exports, CLI commands and flags, `p.*` builders, `paramour.config` fields, wire-rule citations, and version-floor claims now fail `pnpm test` when the skill files and the package disagree. Internal-only export hoists (`*_OPTIONS` flag tables, `COMMANDS`, `PARAMOUR_CONFIG_KEYS`) — no behavior change.

## 0.4.1

### Patch Changes

- [#35](https://github.com/JasonPaff/paramour/pull/35) [`9cf5a70`](https://github.com/JasonPaff/paramour/commit/9cf5a70ac249e6b28c997b8aa5f6d364e174ec01) Thanks [@JasonPaff](https://github.com/JasonPaff)! - Pretty decode errors by default. `ParamsDecodeError`/`SearchDecodeError` messages are now multi-line — a route-anchored header (`Failed to decode search params for /users/[id]:`) plus one `✖ key: message` line per issue — so the Next dev overlay and terminal stacks read like a report instead of a semicolon-joined blob. Both errors carry a new `route` field (the owning route's path pattern, `null` outside a route), `Issue` gains optional structured `expected` (the codec's bare shape label, e.g. `integer`, `enum(asc|desc)`, `csv<integer>[]`), `wire` (the offending wire value), and `reason` (the failure kind: `"duplicate" | "missing" | "parse" | "shape" | "validate"`, exported as `IssueReason`) fields, `decodeSearch` accepts an optional `routePath` third argument, and `formatCodecDescription` gains a `"shape"` style rendering the bare shape label. The message's `(expected …)` suffix is keyed on `reason`, never on message sniffing: it renders exactly where the message cannot name the expected shape itself — missing keys and foreign-validator (`"validate"`) failures — while core's self-describing grammar messages, duplicate-scalar rejections, and shape mismatches go without it. `ParseError` correspondingly gains a structural `selfDescribing` flag that core's own grammar throw sites set.

- Updated dependencies [[`9cf5a70`](https://github.com/JasonPaff/paramour/commit/9cf5a70ac249e6b28c997b8aa5f6d364e174ec01)]:
  - paramour@0.6.0

## 0.4.0

### Minor Changes

- [#32](https://github.com/JasonPaff/paramour/pull/32) [`7528564`](https://github.com/JasonPaff/paramour/commit/7528564aa50bd961cc62222b6bc50477d3ba20ae) Thanks [@JasonPaff](https://github.com/JasonPaff)! - New `@paramour-js/next/testing` entry: `ParamourTestingProvider` and `withParamourTesting` let component tests drive the paramour hooks through a React-context adapter seam instead of module mocks — runner-agnostic, no `vi.mock`/`jest.mock` needed. The hooks now resolve their Next.js reads (params, pathname, search params, router) through the seam with real-Next fallbacks, and the testing adapter can model `params: null` and the pages-router unmounted/pending states.

## 0.3.1

### Patch Changes

- [#27](https://github.com/JasonPaff/paramour/pull/27) [`eff721a`](https://github.com/JasonPaff/paramour/commit/eff721a2f7b49fb5c49663742bf0c8d0af504b35) Thanks [@JasonPaff](https://github.com/JasonPaff)! - Point package metadata at the paramour.dev docs site: real READMEs for every
  published package, `homepage` deep links into the docs, and npm keywords.
- Updated dependencies [[`eff721a`](https://github.com/JasonPaff/paramour/commit/eff721a2f7b49fb5c49663742bf0c8d0af504b35)]:
  - paramour@0.5.1

## 0.3.0

### Minor Changes

- [#24](https://github.com/JasonPaff/paramour/pull/24) [`bfd1585`](https://github.com/JasonPaff/paramour/commit/bfd158538fba154bfbbbe23268804a8e35025d6f) Thanks [@JasonPaff](https://github.com/JasonPaff)! - Declare `engines.node: ">=22.13.0"` in every published package. Node 18 is EOL and was never executed by CI; the supported floor is now Node 22.13 (22 LTS), and CI runs the runtime test suite on exactly that version.

- [#20](https://github.com/JasonPaff/paramour/pull/20) [`981759c`](https://github.com/JasonPaff/paramour/commit/981759c83057867c2d27b5a5704cc44987e6d828) Thanks [@JasonPaff](https://github.com/JasonPaff)! - Remove the codegen toolchain from the public barrel (`emitArtifact`, `writeIfChanged`, `acquireWatcherLock`, `scanRoutes`, `scanAppRoutes`, `scanPagesRoutes`, `resolveRouteDirs`, `watchRouteDirs`, `DEFAULT_DEBOUNCE_MS`, `DEFAULT_PAGE_EXTENSIONS`, and their companion types). These were build-internal plumbing for `withTypedRoutes` and the `paramour` CLI, not app-author API. The public surface is now `withTypedRoutes`, `WithTypedRoutesOptions`, `ParamourConfig`, and `RouteCollisionError`.

### Patch Changes

- [#23](https://github.com/JasonPaff/paramour/pull/23) [`5c6bb83`](https://github.com/JasonPaff/paramour/commit/5c6bb83f43b271690db2dcf825fe0b843cf62787) Thanks [@JasonPaff](https://github.com/JasonPaff)! - Two Next 15 fixes: `@paramour-js/next/pages` no longer fails `next build`
  on Next 15 with `ERR_MODULE_NOT_FOUND` for `next/router` (the import is now
  the extensionful `next/router.js`, which survives Node ESM resolution when
  the package is loaded as an external during page-data collection — no
  `transpilePackages` workaround needed), and `paramour doctor`'s versions
  check now verifies the installed `paramour` against the exact version
  `@paramour-js/next` declares as its dependency instead of warning that the
  two packages' own versions differ — they version independently, so the old
  "release in lockstep" warning fired on every correct install.
- Updated dependencies [[`981759c`](https://github.com/JasonPaff/paramour/commit/981759c83057867c2d27b5a5704cc44987e6d828), [`5c6bb83`](https://github.com/JasonPaff/paramour/commit/5c6bb83f43b271690db2dcf825fe0b843cf62787), [`bfd1585`](https://github.com/JasonPaff/paramour/commit/bfd158538fba154bfbbbe23268804a8e35025d6f)]:
  - paramour@0.5.0

## 0.2.1

### Patch Changes

- Updated dependencies [[`3673256`](https://github.com/JasonPaff/paramour/commit/36732565dd8e37d9daea15c19ac5216148d68675)]:
  - paramour@0.4.0

## 0.2.0

### Minor Changes

- [#15](https://github.com/JasonPaff/paramour/pull/15) [`c828534`](https://github.com/JasonPaff/paramour/commit/c828534b15a7724afe0e1202613b0ee9dab76bb3) Thanks [@JasonPaff](https://github.com/JasonPaff)! - New `@paramour-js/devtools` package: a TanStack Devtools panel for paramour routes. The `@paramour-js/next` hooks now emit one observation per decode change — the live route object, the wire snapshot the decode saw, the full pre-`select` `SafeResult` (or `pending`), which hook reported, and a `navigate` capability — into a dependency-free `Symbol.for("paramour.devtools.seam")` global slot, with every emit site behind a `process.env.NODE_ENV !== "production"` guard and `sideEffects: false` so production bundles erase it all; the seam's types publish via the new types-only `@paramour-js/next/devtools-seam` subpath. The panel shows a session sidebar plus a current-route inspector — per-key wire vs parsed tables with codec shapes from `describeRoute`, default/catch attribution, prominent `issues[]`, and Pages `pending` as a first-class status — and makes search params editable: per-kind widgets with live single-key validation, a raw-wire mode for reproducing invalid values, and commit-to-push through `buildSearchString` (spaces stay `%20`) and the emitting hook's router. Core gains `parseValue(codec, raw)`, the parse twin of `serializeValue`, so tooling can probe a parse without `.catch()` recovery.

### Patch Changes

- [#12](https://github.com/JasonPaff/paramour/pull/12) [`ffd6759`](https://github.com/JasonPaff/paramour/commit/ffd6759f5bcebcef3f8561c18b82e38534ac54c3) Thanks [@JasonPaff](https://github.com/JasonPaff)! - New `p.csv(element?)` codec: a comma-separated scalar list in ONE wire value.

  - Arity-"single", so the full modifier set applies — `.optional()`, `.default([])` (with D8 elision: "no tags" is a bare URL), `.catch()` — unlike `p.stringArray()`'s repeated-key format, which stays first-class for form-shaped interop.
  - Typed elements by composition: `p.csv(p.integer())` is `number[]` on the wire as `1,2,3`; the element must be an unmodified base scalar (presence, default, and catch belong to the list — modified elements fail to compile, nested csv throws at construction).
  - Strict grammar: the empty wire string is `[]`; empty segments (`a,,b`, trailing commas) are `ParseError`s, recoverable via the list's `.catch()`.
  - Serialize-side collision guard: an element serializing to the empty string or containing a comma is a loud `SerializeError` at link-build time — round-trip fidelity over silent corruption.
  - Reflection: `describeCodec` exposes a nested `element` description (`CodecDescription.element`), and `paramour list` renders `csv<integer>`-style shapes (the `@paramour-js/next` change).

- Updated dependencies [[`ffd6759`](https://github.com/JasonPaff/paramour/commit/ffd6759f5bcebcef3f8561c18b82e38534ac54c3), [`f8bc826`](https://github.com/JasonPaff/paramour/commit/f8bc82656031cd74bbae00c49d24ff5da56ce7ab), [`c828534`](https://github.com/JasonPaff/paramour/commit/c828534b15a7724afe0e1202613b0ee9dab76bb3)]:
  - paramour@0.3.0

## 0.1.2

### Patch Changes

- [#10](https://github.com/JasonPaff/paramour/pull/10) [`5c4a25c`](https://github.com/JasonPaff/paramour/commit/5c4a25c37b543ca96df2a2e15291a946ee8a0d56) Thanks [@JasonPaff](https://github.com/JasonPaff)! - Publish with npm provenance and explicit public access (`publishConfig`), and switch release changelogs to the GitHub-linked format.

- Updated dependencies [[`5c4a25c`](https://github.com/JasonPaff/paramour/commit/5c4a25c37b543ca96df2a2e15291a946ee8a0d56)]:
  - paramour@0.2.1

## 0.1.1

### Patch Changes

- Updated dependencies [91ce034]
- Updated dependencies [0a5fb3b]
  - paramour@0.2.0

## 0.1.0

### Minor Changes

- test publish
- 5c387a2: The CLI grows from a single command into a subcommand suite, and core gains a reflection surface to power it.

  **`paramour` (core):** new `describeCodec`/`describeRoute` reflection API (with `CodecDescription`, `RouteDescription`, `ParamDescription`, `SearchDescription`, `CodecDefaultDescription` types). Codecs now carry `~kind` and `~enumMembers` runtime metadata: every `p.*` builder records which builder made it, `p.enum` records its members, and `p.custom` accepts an optional `label` used as the reflected kind. Descriptions cover arity, presence, caught state, enum members, and defaults (value-form defaults include their wire serialization; factory defaults are marked without being invoked).

  **`@paramour-js/next` (CLI):** `paramour generate` keeps its exact flags and behavior, now routed through a subcommand dispatcher alongside four new commands (exit-code contract unchanged: 0 success, 1 verification failed, 2 usage/config/operational):

  - `paramour init` — non-interactive setup: scaffolds `paramour.config.ts`, wraps `next.config.(ts|mjs|js)` with `withTypedRoutes` via a real AST codemod (magicast; idempotent, wraps outside existing wrappers, falls back to printing the exact snippet for shapes it can't transform safely — including CJS `module.exports`), adds a `"paramour": "paramour generate"` package script, runs the first generate, and prints a detect-and-verify summary. Flags: `--dry-run`, `--force`, `--no-config`, `--no-wrap`, `--no-script`, `--no-generate`.
  - `paramour list` — prints every filesystem route (the scan stays authoritative) overlaid with its params/search shape read from `defineAppRoute`/`definePagesRoute` call sites: source files are content-scanned for the constructors and matching modules are evaluated via jiti, degrading per-module on load failures. Reports filesystem-only routes, orphan definitions, and duplicates; `--json` for machine-readable output. New optional `routeFiles` config globs pin the definition scan when the heuristic misfires.
  - `paramour doctor` — standalone diagnostics: config validity, route-dir discovery, artifact freshness, next.config wrap state, paramour/@paramour-js/next version alignment, tsconfig artifact coverage, and definition-discovery health. Warnings exit 0, failures exit 1; `--json` supported.
  - `paramour check` — first-class alias of `generate --check` (rejects `--watch`).

- 84b4ee5: **Breaking:** the core route surface is now two-router. `defineRoute` is retired in favor of `defineAppRoute` / `definePagesRoute` — neither router is the implicit default, and the constructor declares the route's `~router` brand (`"app" | "pages"`), which gates the parse surface at compile time: the async props methods (`parse` / `parseParams` / `parseSearch` and their safe twins) exist on app routes only, and the new synchronous `parseContext` / `safeParseContext` (reading `getServerSideProps` / `getInitialProps`-shaped `{ params?, query }` contexts) exist on pages routes only. `href()` and the standalone decoders stay router-agnostic. The registry splits per router: `ParamourRegister` is now augmented with `appRoutes` / `pagesRoutes` (each independently absent when unscanned), replacing `routes`, and the artifact emitter writes `appRoutes` accordingly — regenerate with `paramour generate`. Pages routes additionally reject search keys that shadow a path param (`router.query` merges the two with the route param winning, so such a codec could never receive a value); app routes are unaffected. New exports: `AnyAppRoute`, `AnyPagesRoute`, `AppRoute`, `PagesRoute`, `PagesContext`, `RouterKind`, `RegisteredAppRoutePaths`, `RegisteredPagesRoutePaths`.
- da9d8ef: Read hooks gain TanStack-style selectors and raw-slice stabilization.

  **Selectors (all six read hooks):** `useSearch`, `useSearchOrThrow`, `useRouteParams`, and `useRouteParamsOrThrow` (app) plus `useSearch` and `useRouteParams` (pages) now take an optional second argument `{ select, equality? }`. `select` projects the decoded value — safe hooks return `SafeResult<U>` (pages: `RouterResult<U>`) with the error/pending arms passing through untouched; `*OrThrow` hooks return the bare selection. Result equality is `Object.is` by default with a one-level `equality: "shallow"` opt-in, so an unchanged selection keeps its previous reference (wrapper included) when other params change — memoized children, effect deps, and query keys downstream stop churning. Selector throws propagate to the error boundary (a selector bug is a code bug, not URL data), and selector identity is never compared, so inline arrows are fine.

  **Raw-slice stabilization (all hooks, selector or not):** results are now keyed on the _declared slice_ of the raw source — the route's declared search keys' wire values / its dynamic segment names' values — instead of Next's object reference. A URL change that only touches keys the route doesn't own (`?utm_source=` churn) returns the previous result by identity without re-decoding, and the error arm is stabilized the same way. `rawSearch` routes fingerprint every key (their schema legitimately sees all of them), pages routes additionally exclude their own path params. Breaking (behavioral): a fresh `URLSearchParams`/`query` object with an identical declared slice now returns the _identical_ result object, where it previously produced a fresh equal one.

  Honest framing: Next owns the subscription, so components calling these hooks still re-render on any URL change — selectors stabilize _slices_, they cannot skip renders (unlike TanStack Router, which owns its store).

- e7f1fb1: **Breaking:** the `/client` subpath is retired in favor of per-router entries. The app hooks move unchanged to `@paramour-js/next/app` (`"use client"` retained) and are now gated to `AnyAppRoute`, so a pages-branded route at an app hook call site is a compile error. New `@paramour-js/next/pages` entry — deliberately without a `"use client"` directive — exports `useRouteParams` / `useSearch` over `next/router` returning the three-state `RouterResult<T>` (`SafeResult<T> | { status: "pending" }`): `pending` until `router.isReady` (only ever observed on statically-optimized pages; `getServerSideProps` pages are ready from the first render), then the familiar `success` / `error` arms — a decode failure never throws. `useSearch` subtracts the route's path-param names from the merged `router.query` before decoding, mirroring `parseContext`'s server-side split. Calling the pages hooks from a component mounted under the App Router rethrows `next/router`'s unmounted error as a `ParamourError` naming the `/app`-vs-`/pages` mistake. There are deliberately no `OrThrow` variants on `/pages`: throwing on `pending` would flash error boundaries on static-optimized first renders — pair the hooks with `route.parseContext` in `getServerSideProps` instead. Each entry's bundle graph stays disjoint (`next/navigation` unreachable from `/pages` and vice versa), asserted on the built dist.
- d67d40f: **Breaking:** `SafeResult<T>` now discriminates on a `status` field — `{ status: "success"; data: T } | { status: "error"; error: RouteDecodeError }` — replacing the previous data-xor-error shape (`{ data } | { error }`). Narrow with `result.status === "error"` instead of `if (result.error)`. Affects every safe surface: `safeParse` / `safeParseParams` / `safeParseSearch`, `safeDecodeParams` / `safeDecodeSearch`, and the `useRouteParams` / `useSearch` client hooks. This unifies the shape with the upcoming Pages Router hooks' three-state `RouterResult`, which extends the same union with a `{ status: "pending" }` member.
- 6bf0a65: **Breaking:** the scanner and artifact pipeline are now two-router. `scanRoutes` is now the orchestrator — it takes `{ appDir?, pagesDir? }` and returns `{ appRoutes, pagesRoutes }` — with the App Router walker renamed to `scanAppRoutes` and a new `scanPagesRoutes` implementing the Pages Router rules (any file matching `pageExtensions` routes; `index.<ext>` maps to its directory; dynamic segments on files; top-level-only exclusion of `api/`, `_app`, `_document`, `_error`, `404`, `500`; `(group)`/`@slot`/`(.)x` are literal segments). `resolveAppDir` is replaced by the joint `resolveRouteDirs`: a root `app/` or `pages/` disables the `src/` variants for both routers, and an ignored `src/` dir containing page files is a hard config error. The emitted artifact now carries per-router registry members (`appRoutes` / `pagesRoutes`, either absent when its scan is empty); `withTypedRoutes` and the CLI (new `--pages-dir` flag; a route dir is required, but either one suffices) watch and generate over both dirs. Route collisions are errors instead of silent dedupes, exported as `RouteCollisionError`: two files mapping to one path (route-group twins, extension twins, `blog.tsx` + `blog/index.tsx`), a path present in both routers, different slug names at one position, and an optional catch-all beside its own base path. The CLI exits 2 and `withTypedRoutes` throws during config evaluation; a collision during watch logs loudly and keeps the last good artifact (drift reports now name the router per path). Regenerate committed artifacts with `paramour generate` — app-only projects produce byte-identical output.
- 547a517: Typed-routes codegen foundations: the filesystem scanner (`scanRoutes`, `resolveAppDir`, `DEFAULT_PAGE_EXTENSIONS`) and the artifact emitter (`emitArtifact`, `writeIfChanged`). Scanner output is the sorted, deduped union of URL-shaped route paths (groups stripped, slots/interception/private subtrees skipped, dynamic segments verbatim); emitter output is deterministic LF-only text whose empty case preserves the world-A `string` fallback, written via byte-compare write-if-changed. A world A/B compiler-API integration test proves the generated `paramour-env.d.ts` flips `defineRoute` literal verification on.
- 7f33742: Typed-routes dev machinery: the debounced watcher (`watchAppDir`) and the cross-process pidfile lock (`acquireWatcherLock`). The watcher is native recursive `fs.watch` where any event collapses into debounce → full rescan, with the artifact path and `node_modules`/`.next` subtrees ignored and all failures surfaced non-fatally via `onError`. The lock is deliberately best-effort: liveness-probe the recorded PID, decline against a live owner, take over a stale one, and clean up on exit/SIGINT/SIGTERM with signal re-raise.

### Patch Changes

- e6f8b4f: Fix the hand-authored `next/navigation` ambient under-declaring `useParams`, and pin paramour's assumptions about Next against a real Next in CI.

  `@paramour-js/next` is hermetic — `next` is a peer dependency and the package typechecks against a hand-written `declare module "next/navigation"`. That ambient declared `useParams(): Record<string, string | string[]>`, but real Next is `useParams<T extends Params = Params>(): T` where `Params = Record<string, string | string[] | undefined>`. The ambient was _narrower_ than reality, so the client hooks were typed as though Next never returns undefined param values. Not a runtime bug — `client.ts` forwards the value straight into `decodeParams`/`safeDecodeParams`, whose `ParamsSource` already admits `undefined` — but the declaration was a lie, and nothing caught it because no test in the repo ever loaded Next.

  `useParams` is now declared as core's `ParamsSource`, naming the type the hooks actually forward into rather than restating its shape. A compile-time guard (`packages/next/test/ambient-navigation.ts`) asserts the ambient is exactly `ParamsSource` in both directions, so narrowing it again fails `typecheck`.

  The other half is a new private workspace package, `examples/next-compat`, which imports a **real** Next and typechecks four previously unverified claims: that Next's `useParams`/`useSearchParams` return values are legal `ParamsSource`/`SearchSource` decoder inputs (and are not `any`); that Next's `PHASE_DEVELOPMENT_SERVER`/`PHASE_PRODUCTION_BUILD` still equal the strings `with-typed-routes.ts` hardcodes — a divergence would silently turn `withTypedRoutes` into a no-op; that a real page's props are assignable to core's `RouteProps`; and that `withTypedRoutes(...)`'s return is a valid `next.config.ts` default export. It runs in the existing CI job against Next 16 and in a new `next-compat` matrix job against Next 15.5.20 and 16.2.10, making the "latest two majors, verified in CI matrix" support policy true rather than aspirational.

- 7866f66: `safeDecodeParams` / `safeDecodeSearch` move to core and become public API. They were previously private modules inside `@paramour-js/next` that the client hooks used internally — unreachable by consumers (the package's `exports` map never exposed them). They are framework-agnostic sync `SafeResult` wrappers over core's own `decodeParams`/`decodeSearch`, so they now live beside the throwing versions and are exported from `paramour`, along with the `ParamsSource` type. `@paramour-js/next`'s hooks import them from core; its public surface is unchanged.
- 4bab1d1: Hardening fixes surfaced by the new test suite. `acquireWatcherLock` throwing (e.g. a directory sitting at the pidfile path) no longer escapes uncaught: `paramour generate --watch` maps it to the documented exit 2 instead of crashing the bin with an unhandled rejection, and `withTypedRoutes`' dev phase warns once and continues in stale-types mode instead of taking down `next dev`. Config validation now rejects `pageExtensions` entries with a leading dot (they silently matched nothing) in both the config file and the `--page-extensions` flag, and a JSON config with invalid syntax now names the file in its error message.
- Updated dependencies
- Updated dependencies [5c387a2]
- Updated dependencies [84b4ee5]
- Updated dependencies [6ca66da]
- Updated dependencies [1b2f492]
- Updated dependencies [e0d5e07]
- Updated dependencies [6f72188]
- Updated dependencies [8b718e0]
- Updated dependencies [2cd8202]
- Updated dependencies [7866f66]
- Updated dependencies [d67d40f]
- Updated dependencies [c623513]
- Updated dependencies [598ddd4]
  - paramour@0.1.0
