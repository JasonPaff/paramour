# paramour

## 1.0.0

### Major Changes

- [#65](https://github.com/JasonPaff/paramour/pull/65) [`1ff43d2`](https://github.com/JasonPaff/paramour/commit/1ff43d21a7be809fd9aadc296a7b5384049d520e) Thanks [@JasonPaff](https://github.com/JasonPaff)! - First stable release. From here on, semver applies as the [Stability & versioning page](https://paramour.dev/docs/reference/stability) describes, and breaking changes wait for 2.0. The packages now require each other at `^1.0.0`, so upgrade them together. Any other changes to this package since 0.11.3 are listed with this entry.

### Patch Changes

- [#88](https://github.com/JasonPaff/paramour/pull/88) [`b359ce4`](https://github.com/JasonPaff/paramour/commit/b359ce41fad493b5a944ea03624d50f3dd1b53b8) Thanks [@JasonPaff](https://github.com/JasonPaff)! - `formatCodecDescription` now quotes a default whose wire form is empty or starts or ends with whitespace. `paramour list` used to print an empty-string default as `(default: )` and now prints `(default: "")`. The devtools panel shows `=""`.

## 1.0.0-rc.4

### Patch Changes

- [#88](https://github.com/JasonPaff/paramour/pull/88) [`b359ce4`](https://github.com/JasonPaff/paramour/commit/b359ce41fad493b5a944ea03624d50f3dd1b53b8) Thanks [@JasonPaff](https://github.com/JasonPaff)! - `formatCodecDescription` now quotes a default whose wire form is empty or starts or ends with whitespace. `paramour list` used to print an empty-string default as `(default: )` and now prints `(default: "")`. The devtools panel shows `=""`.

## 1.0.0-rc.3

## 1.0.0-rc.2

## 1.0.0-rc.1

## 1.0.0-rc.0

### Major Changes

- [#65](https://github.com/JasonPaff/paramour/pull/65) [`1ff43d2`](https://github.com/JasonPaff/paramour/commit/1ff43d21a7be809fd9aadc296a7b5384049d520e) Thanks [@JasonPaff](https://github.com/JasonPaff)! - 1.0 release candidate. The public API is frozen: from 1.0 on, semver applies as the Stability & versioning page describes, and breaking changes wait for 2.0. This release adds no changes beyond 0.11.3. Install it with the `rc` dist-tag (`npm install paramour@rc`) and report anything that should change before 1.0.0 final.

## 0.11.3

## 0.11.2

### Patch Changes

- [#61](https://github.com/JasonPaff/paramour/pull/61) [`521a4b4`](https://github.com/JasonPaff/paramour/commit/521a4b43afc16d28591b2e75d0542d3896e1f6ef) Thanks [@JasonPaff](https://github.com/JasonPaff)! - `.catch()` on a required or defaulted codec now rejects an `undefined` fallback at compile time even when the codec's output type includes `undefined` (for example `p.custom<string | undefined>`). That chain already threw at runtime; only an `.optional()` codec may recover to absent.

- [#61](https://github.com/JasonPaff/paramour/pull/61) [`521a4b4`](https://github.com/JasonPaff/paramour/commit/521a4b43afc16d28591b2e75d0542d3896e1f6ef) Thanks [@JasonPaff](https://github.com/JasonPaff)! - `describeRoute` reports `trailingSlash` whenever the route's config sets it, `false` included, so an explicit opt-out is distinguishable from an unset option. `RouteDescription.trailingSlash` is now typed `boolean`.

## 0.11.1

## 0.11.0

### Minor Changes

- [#55](https://github.com/JasonPaff/paramour/pull/55) [`66d7f5e`](https://github.com/JasonPaff/paramour/commit/66d7f5ee40cca12fbc45a9b0d263c8c45a31b383) Thanks [@JasonPaff](https://github.com/JasonPaff)! - Add an opt-in `trailingSlash` route option. A route defined with `defineAppRoute(path, { trailingSlash: true, … })` (or `definePagesRoute`) builds every non-root path with a trailing slash, from `href` and `buildPath` alike: `/asset/?type=skill`, `/docs/a/b/`, and `/docs/` for an elided optional catch-all, while the root stays `/`. It matches a Next app with `trailingSlash: true` in `next.config`, such as a static export, and needs no Next runtime, so core-only code (a CLI printing absolute links) builds the same URLs. The default and wire-format rule R6 are otherwise unchanged; the path literal and the `Href` brand stay slash-free, and `describeRoute` reports `trailingSlash: true` for opted-in routes.

## 0.10.0

### Minor Changes

- [#52](https://github.com/JasonPaff/paramour/pull/52) [`412366d`](https://github.com/JasonPaff/paramour/commit/412366d6676228568fbd6eee9557a9eb1eda2218) Thanks [@JasonPaff](https://github.com/JasonPaff)! - **`.optional()` codecs can recover a bad value to absent.** `.catch()` on an `.optional()` codec now accepts `undefined` (or a factory returning it), so a malformed value decodes as `undefined` instead of failing the decode: `p.enum(["gold", "silver"]).optional().catch(undefined)`. Use it when a bad value should mean "nothing selected" and no in-domain value says that. Required and defaulted codecs still need a value fallback. On them, `.catch(undefined)` fails to compile and throws a `ParamourError` at runtime. Apply `.optional()` first. `nuqsParser` maps the absent fallback to nuqs's `null`.

## 0.9.0

### Minor Changes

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

- [#48](https://github.com/JasonPaff/paramour/pull/48) [`cec092d`](https://github.com/JasonPaff/paramour/commit/cec092d1037c84d0eb4a9995c4bb22ef12d20152) Thanks [@JasonPaff](https://github.com/JasonPaff)! - `p.timestamp()` now accepts `±HH:MM` UTC offsets on input, alongside `Z`. `2026-07-18T14:30:00+02:00` decodes to the same instant as `2026-07-18T12:30:00Z`. Output is unchanged: always UTC `Date#toISOString()`, so every instant still has exactly one URL. Offsets outside `00:00`–`23:59` are rejected, and so is any instant that falls outside years 0000–9999 once the offset is applied. This finalizes the 1.0 grammar; previously, offset timestamps failed to parse (and fell back to `.catch()`).

## 0.8.0

## 0.7.0

### Minor Changes

- [#41](https://github.com/JasonPaff/paramour/pull/41) [`5f348a7`](https://github.com/JasonPaff/paramour/commit/5f348a7cdee69a5e29903ecd5ec17372a4898bf0) Thanks [@JasonPaff](https://github.com/JasonPaff)! - Lockstep versioning: all published packages now share one version via a changesets fixed group and release together. The devtools package is renamed from `@paramour-js/devtools` to `@paramour-js/devtools-panel` — the old name's version history (1.0.0–6.0.0, the product of a peer-range bump loop) is retired and the old package is deprecated/unpublished on npm. Its peer ranges on `paramour` and `@paramour-js/next` are now wide static ranges (`>=0.6.0`); the same-version releases of the fixed group are the actual compatibility contract.

## 0.6.0

### Minor Changes

- [#35](https://github.com/JasonPaff/paramour/pull/35) [`9cf5a70`](https://github.com/JasonPaff/paramour/commit/9cf5a70ac249e6b28c997b8aa5f6d364e174ec01) Thanks [@JasonPaff](https://github.com/JasonPaff)! - Pretty decode errors by default. `ParamsDecodeError`/`SearchDecodeError` messages are now multi-line — a route-anchored header (`Failed to decode search params for /users/[id]:`) plus one `✖ key: message` line per issue — so the Next dev overlay and terminal stacks read like a report instead of a semicolon-joined blob. Both errors carry a new `route` field (the owning route's path pattern, `null` outside a route), `Issue` gains optional structured `expected` (the codec's bare shape label, e.g. `integer`, `enum(asc|desc)`, `csv<integer>[]`), `wire` (the offending wire value), and `reason` (the failure kind: `"duplicate" | "missing" | "parse" | "shape" | "validate"`, exported as `IssueReason`) fields, `decodeSearch` accepts an optional `routePath` third argument, and `formatCodecDescription` gains a `"shape"` style rendering the bare shape label. The message's `(expected …)` suffix is keyed on `reason`, never on message sniffing: it renders exactly where the message cannot name the expected shape itself — missing keys and foreign-validator (`"validate"`) failures — while core's self-describing grammar messages, duplicate-scalar rejections, and shape mismatches go without it. `ParseError` correspondingly gains a structural `selfDescribing` flag that core's own grammar throw sites set.

## 0.5.1

### Patch Changes

- [#27](https://github.com/JasonPaff/paramour/pull/27) [`eff721a`](https://github.com/JasonPaff/paramour/commit/eff721a2f7b49fb5c49663742bf0c8d0af504b35) Thanks [@JasonPaff](https://github.com/JasonPaff)! - Point package metadata at the paramour.dev docs site: real READMEs for every
  published package, `homepage` deep links into the docs, and npm keywords.

## 0.5.0

### Minor Changes

- [#20](https://github.com/JasonPaff/paramour/pull/20) [`981759c`](https://github.com/JasonPaff/paramour/commit/981759c83057867c2d27b5a5704cc44987e6d828) Thanks [@JasonPaff](https://github.com/JasonPaff)! - Move `parseValue` and `foreignMessage` off the main barrel to a new `paramour/internal` entry point. Both exist for derived tooling (reflection-driven probes, error-message hardening), not app authors; the new subpath is explicitly unstable and outside the documented public API.

- [#23](https://github.com/JasonPaff/paramour/pull/23) [`5c6bb83`](https://github.com/JasonPaff/paramour/commit/5c6bb83f43b271690db2dcf825fe0b843cf62787) Thanks [@JasonPaff](https://github.com/JasonPaff)! - `RouteProps`, `ParamsProps`, and `SearchProps` are now promise-only, so a
  page typed `props: RouteProps` passes Next 15.5's generated `.next/types`
  page check (`params` must be `Promise<any> | undefined`) instead of failing
  `next build`. The parse surface stays lenient: `parse`/`safeParse`/
  `parseParams`/`parseSearch` now accept the new `RoutePropsInput` /
  `ParamsPropsInput` / `SearchPropsInput` types, which keep admitting plain
  sync objects (tests, server code). Breaking only for code that annotated
  sync props with the old types — annotate with the `*Input` types instead.

- [#24](https://github.com/JasonPaff/paramour/pull/24) [`bfd1585`](https://github.com/JasonPaff/paramour/commit/bfd158538fba154bfbbbe23268804a8e35025d6f) Thanks [@JasonPaff](https://github.com/JasonPaff)! - Declare `engines.node: ">=22.13.0"` in every published package. Node 18 is EOL and was never executed by CI; the supported floor is now Node 22.13 (22 LTS), and CI runs the runtime test suite on exactly that version.

## 0.4.0

### Minor Changes

- [#16](https://github.com/JasonPaff/paramour/pull/16) [`3673256`](https://github.com/JasonPaff/paramour/commit/36732565dd8e37d9daea15c19ac5216148d68675) Thanks [@JasonPaff](https://github.com/JasonPaff)! - Close the nuqs parser-parity gaps:

  - New `p.array(element?)` — a typed repeated-key list codec (`?ids=1&ids=2`), generalizing the old `p.stringArray()` by element composition: any unmodified base scalar codec (including `p.csv(...)`) works as the element; omitted, elements are strings.
  - New `p.index(schema?)` — a 1-based-on-wire / 0-based-in-memory integer for pagination (`?page=1` ↔ index 0). Stricter than nuqs's `parseAsIndex`: wire values below 1 are a `ParseError` (recoverable via `.catch()`), and negative in-memory indexes fail loud with a `SerializeError` at link-build time.
  - BREAKING: `p.stringArray()` is removed — `p.array()` with no argument is the exact replacement.
  - `describeCodec` reflects `p.array`'s element (kind `"array"` plus a nested `element` description); `formatCodecDescription` renders repeated-key lists as `integer[]`/`enum(a|b)[]`-style labels.

## 0.3.0

### Minor Changes

- [#12](https://github.com/JasonPaff/paramour/pull/12) [`ffd6759`](https://github.com/JasonPaff/paramour/commit/ffd6759f5bcebcef3f8561c18b82e38534ac54c3) Thanks [@JasonPaff](https://github.com/JasonPaff)! - New `p.csv(element?)` codec: a comma-separated scalar list in ONE wire value.

  - Arity-"single", so the full modifier set applies — `.optional()`, `.default([])` (with D8 elision: "no tags" is a bare URL), `.catch()` — unlike `p.stringArray()`'s repeated-key format, which stays first-class for form-shaped interop.
  - Typed elements by composition: `p.csv(p.integer())` is `number[]` on the wire as `1,2,3`; the element must be an unmodified base scalar (presence, default, and catch belong to the list — modified elements fail to compile, nested csv throws at construction).
  - Strict grammar: the empty wire string is `[]`; empty segments (`a,,b`, trailing commas) are `ParseError`s, recoverable via the list's `.catch()`.
  - Serialize-side collision guard: an element serializing to the empty string or containing a comma is a loud `SerializeError` at link-build time — round-trip fidelity over silent corruption.
  - Reflection: `describeCodec` exposes a nested `element` description (`CodecDescription.element`), and `paramour list` renders `csv<integer>`-style shapes (the `@paramour-js/next` change).

- [#14](https://github.com/JasonPaff/paramour/pull/14) [`f8bc826`](https://github.com/JasonPaff/paramour/commit/f8bc82656031cd74bbae00c49d24ff5da56ce7ab) Thanks [@JasonPaff](https://github.com/JasonPaff)! - Type-level: `.default()` now has two overloads (value vs factory form) driving a literal-typed `~defaultElides` via a new fifth `Codec` type parameter, `E extends boolean = boolean`. Runtime behavior is unchanged; derived surfaces (`@paramour-js/nuqs`) can now distinguish value-form defaults (non-nullable, D8-eliding) from factory defaults (never eliding) in the type system. Existing `Codec<Out, P, C, A>` references remain valid — the new parameter defaults to `boolean`.

- [#15](https://github.com/JasonPaff/paramour/pull/15) [`c828534`](https://github.com/JasonPaff/paramour/commit/c828534b15a7724afe0e1202613b0ee9dab76bb3) Thanks [@JasonPaff](https://github.com/JasonPaff)! - New `@paramour-js/devtools` package: a TanStack Devtools panel for paramour routes. The `@paramour-js/next` hooks now emit one observation per decode change — the live route object, the wire snapshot the decode saw, the full pre-`select` `SafeResult` (or `pending`), which hook reported, and a `navigate` capability — into a dependency-free `Symbol.for("paramour.devtools.seam")` global slot, with every emit site behind a `process.env.NODE_ENV !== "production"` guard and `sideEffects: false` so production bundles erase it all; the seam's types publish via the new types-only `@paramour-js/next/devtools-seam` subpath. The panel shows a session sidebar plus a current-route inspector — per-key wire vs parsed tables with codec shapes from `describeRoute`, default/catch attribution, prominent `issues[]`, and Pages `pending` as a first-class status — and makes search params editable: per-kind widgets with live single-key validation, a raw-wire mode for reproducing invalid values, and commit-to-push through `buildSearchString` (spaces stay `%20`) and the emitting hook's router. Core gains `parseValue(codec, raw)`, the parse twin of `serializeValue`, so tooling can probe a parse without `.catch()` recovery.

## 0.2.1

### Patch Changes

- [#10](https://github.com/JasonPaff/paramour/pull/10) [`5c4a25c`](https://github.com/JasonPaff/paramour/commit/5c4a25c37b543ca96df2a2e15291a946ee8a0d56) Thanks [@JasonPaff](https://github.com/JasonPaff)! - Publish with npm provenance and explicit public access (`publishConfig`), and switch release changelogs to the GitHub-linked format.

## 0.2.0

### Minor Changes

- 91ce034: Add `standardSearchSchema(route)` (and the `StandardSearchSchema` type): exports a route's `search:` config as a spec-compliant Standard Schema, so the same route definition can validate tRPC inputs, server-action payloads, or TanStack Router `validateSearch`.

  The schema is the URL wire contract, verbatim. Two things to know up front:

  - **No coercion, ever.** It accepts wire strings (`{ page: "2" }`), not decoded values (`{ page: 2 }`) — the inferred input type (`Record<string, string | string[] | undefined>`) enforces this at compile time, and decoded values are rejected with issues at runtime. TanStack Router users need a string-preserving `parseSearch`.
  - **`.catch()` semantics are exported too.** On a `.catch()` codec, invalid API input silently coerces to the fallback instead of erroring — byte-identical to URL decode, which is the point: one semantics for every consumer.

  Defaults apply, unknown keys strip silently, and duplicate values on a scalar codec reject — exactly as `decodeSearch` behaves. `rawSearch` routes are supported (input is the raw wire record; output is the inner schema's output). Contract-violating input (non-objects, non-string values) becomes issues rather than thrown errors at this one boundary; async raw schemas and malformed configs still throw.

  Also adds `SearchSourceError` (a `ParamourError` subclass, exported): `decodeSearch`/`safeDecodeSearch` now throw it for source-shape violations — a non-object source or a non-string value under a read key — instead of a bare `ParamourError`. Messages are unchanged, and `instanceof ParamourError` still matches.

- 0a5fb3b: `href` now accepts a registered static path string as an alternative to a route object: `href("/about")`, `href("/about", { hash: "team" })`. Defining a route for a static path purely to link to it safely is no longer necessary — the generated registry already verifies the path against the filesystem, and the string form returns the same branded `Href<"/about">` a route object would.

  - The static-path union is **derived** from the existing per-router registry unions (a path containing `[` is dynamic) — no change to the generated `paramour-env.d.ts` format; already-generated artifacts gain the feature for free. New exported types: `RegisteredStaticAppRoutePaths`, `RegisteredStaticPagesRoutePaths`, and the router-agnostic `RegisteredStaticRoutePaths` the string overload consumes (its permissive `string` fallback applies only when NEITHER router has generated routes, so single-router projects keep full verification).
  - The string form's options are **hash-only** (`StaticHrefOptions`, also exported): `params`/`search` are banned at the type level. A static path that needs query params still warrants `defineAppRoute` with search codecs — typed serialization remains the only road to a query string.
  - Pre-generation, any string is accepted (the same documented unverified fallback the route constructors carry). A runtime guard backstops it: a path that doesn't start with `/` or contains `[`, `]`, `?`, or `#` throws `ParamourError`, as does a JS caller passing a `params`/`search` half.
  - Optional catch-all routes (`/docs/[[...slug]]`) are not in the static union even though `/docs` is a reachable URL — they carry a codec, so linking them stays route-object work (`href(docsRoute)` already builds `/docs` bare).
  - Known diagnostics change: a failing route-object `href` call now reports TS2769 ("No overload matches this call") with the specific diagnosis in the last-overload detail, instead of a direct single-overload error.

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
- 1b2f492: New `encodeStaticParams(route, params)` — the static-generation twin of `encodeParams`. Returns the per-param record of codec-serialized wire values that App Router `generateStaticParams` entries and Pages Router `getStaticPaths` `{ params }` objects expect (`{ photoId: "42" }`, catch-alls as `string[]`). Values are NOT percent-encoded — Next percent-encodes static-params values itself, so pre-encoding would double-encode — static segments are skipped, and an elided optional catch-all OMITS its key (the R3 base-path variant on both routers). Shares `encodeParams`' R1–R4 validation: a missing required param, a non-array catch-all, an empty required catch-all, or an empty-string segment is a `SerializeError` at build time. The return type, `InferStaticParams<R>`, is mapped per segment kind (`[id]` → `string`, `[...seg]` → `string[]`, `[[...slug]]` → optional `string[]`) and assignable to what both static surfaces accept.
- 6f72188: Route-layer foundations: `defineRoute` with the type-level path grammar, define-time path validation, and the `ParamourRegister`/`RegisteredRoutePaths` codegen registry interfaces; brand-based `instanceof` hardening across the `ParamourError` hierarchy (dual-package safe); `ParamsDecodeError` and the `RouteDecodeError` union; `SearchIssue` renamed to `Issue` (breaking, pre-release).
- 8b718e0: Route-layer link building: `href()` with the branded `Href<Path>` return type (assignable to `string`, never from it), fixed path–query–fragment assembly with verbatim hash emission (S10), and the `InferHrefInput` options type with presence-driven optionality on both halves — `params` and `search` (and the whole options argument) are omittable exactly when no key is required, so `href(docsRoute)` works for optional-catch-all-only routes. Also adds fast-check round-trip property tests pinning the wire-format contract and a second tstyche target exercising post-generation registry behavior through a `declare module "paramour"` augmentation.
- 2cd8202: Route-layer parse runtime: path serialization and decoding per the wire-format R-rules — `encodeParams`/`buildPath` (R1–R4: percent-encoded segments, element-wise catch-alls, optional-catch-all elision, loud `SerializeError`s for `[]`/`""`) and `decodeParams` (strict shape validation as aggregated issues, element-wise `.catch()` recovery for catch-alls) — plus the six parse methods on route objects (`parse`/`safeParse`, `parseParams`/`safeParseParams`, `parseSearch`/`safeParseSearch`) with structural `RouteProps`/`ParamsProps`/`SearchProps`, the data-xor-error `SafeResult`, and params-before-search error precedence. Conformance cases C16/C17 are now live.
- 7866f66: `safeDecodeParams` / `safeDecodeSearch` move to core and become public API. They were previously private modules inside `@paramour-js/next` that the client hooks used internally — unreachable by consumers (the package's `exports` map never exposed them). They are framework-agnostic sync `SafeResult` wrappers over core's own `decodeParams`/`decodeSearch`, so they now live beside the throwing versions and are exported from `paramour`, along with the `ParamsSource` type. `@paramour-js/next`'s hooks import them from core; its public surface is unchanged.
- d67d40f: **Breaking:** `SafeResult<T>` now discriminates on a `status` field — `{ status: "success"; data: T } | { status: "error"; error: RouteDecodeError }` — replacing the previous data-xor-error shape (`{ data } | { error }`). Narrow with `result.status === "error"` instead of `if (result.error)`. Affects every safe surface: `safeParse` / `safeParseParams` / `safeParseSearch`, `safeDecodeParams` / `safeDecodeSearch`, and the `useRouteParams` / `useSearch` client hooks. This unifies the shape with the upcoming Pages Router hooks' three-state `RouterResult`, which extends the same union with a `{ status: "pending" }` member.
- c623513: `InferSearchInput` (and therefore `href`'s / `encodeSearch`'s search input) now admits an explicit `undefined` on omittable keys — optional, defaulted, and arity-"many". The runtime has always treated an explicit `undefined` value as absence (the key is omitted from the wire, S3); only the type rejected it, which under `exactOptionalPropertyTypes` forced key-by-key conditional reassembly when flowing a decoded search object back into `href` (middleware canonicalization, form round-trips). A decoded `InferSearchOutput` is now directly assignable to the matching `InferSearchInput`. Required keys still reject `undefined` at the type level, matching the runtime `SerializeError`.

### Patch Changes

- 6ca66da: Route props promise rejections carrying a string `digest` now propagate unwrapped instead of being rebranded as `ParamourError`s. Next's control-flow errors (`DYNAMIC_SERVER_USAGE`, `NEXT_REDIRECT`, `NEXT_NOT_FOUND`, …) use that convention — the same one `unstable_rethrow` keys on — and Next itself rejects the `searchParams` promise with the dynamic-usage sentinel when a `generateStaticParams` page reads search params during prerender. Wrapping the sentinel hid the digest, turning a graceful bail-to-dynamic into a failed `next build`. Digest-less rejections keep the `ParamourError` brand as before.
- e0d5e07: Two `href()` hardening fixes from review. Type level: an options half whose input has no keys (static route → `params`, no search config → `search`) is now banned outright (`?: never`, mirroring `RouteConfig`'s static-path stance) — previously it typed as `Partial<Record<Key, {}>>`, which is exempt from excess-property checking, so junk `params`/`search` objects compiled and were silently dropped from the link. Runtime: hand-built route objects missing `~search` or `~params` now fail with branded `ParamourError`s at the `encodeSearch`/`decodeSearch` config guards and `requireCodec`, instead of leaking raw `TypeError`s.
- 598ddd4: Fix `rawSearch` producing the bogus issue key `"0"` instead of the `<search>` sentinel for root-level validation issues raised by ArkType.

  Standard Schema types `issue.path` as a `ReadonlyArray`, and a `ReadonlyArray` may be an `Array` subclass. ArkType's is (`ReadonlyPath`), and its constructor is variadic. `Array.prototype.map` builds its result via `Symbol.species` — `new ReadonlyPath(0)` — so mapping over an _empty_ path array yielded the one-element array `[0]`, which then joined to the key `"0"`. Every array paramour receives from a validator is now copied with `Array.from`, which ignores `Symbol.species`. The same hardening is applied to the `issues` array in `p.*` schema refinements.

  Zod and Valibot were unaffected. A new cross-validator interop suite exercises zod, valibot, and arktype against every Standard Schema call site — path-segment forms (bare strings vs. Valibot's `{ key }` objects), root-issue shapes (`[]` vs. omitted), and the rejection of async `validate` — so vendor-specific assumptions are now pinned against the real packages rather than hand-rolled stand-ins.
