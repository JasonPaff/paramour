import type { AnyCodec, Arity, CodecKind, Presence } from "./codec.js";
import type { AnyRoute, RouterKind } from "./route.js";
import type { SearchConfig, SearchSlot } from "./search.js";

/**
 * `.default()` in reflected form. Value-form defaults carry their wire
 * serialization (the same text D8 elision compares against); factory
 * defaults have no stable wire form — invoking one per description would
 * leak time-varying values into what should be static metadata.
 */
export type CodecDefaultDescription =
  | { readonly kind: "factory" }
  | { readonly kind: "value"; readonly wire: string };

/**
 * A codec's reflection surface: everything `paramour list`-style tooling
 * needs to render a config without executing parse/serialize. Optional
 * members are ABSENT (not `undefined`) when they don't apply —
 * exactOptionalPropertyTypes consumers can spread these safely.
 */
export interface CodecDescription {
  readonly arity: Arity;
  readonly caught: boolean;
  readonly defaultValue?: CodecDefaultDescription;
  /**
   * Nested description of a composite list codec's element scalar (`p.csv`
   * and `p.array`).
   */
  readonly element?: CodecDescription;
  readonly enumMembers?: readonly string[];
  readonly kind: CodecKind;
  /** A `p.custom` codec's display label, when it was given one. */
  readonly label?: string;
  readonly presence: Presence;
}

/** Rendering styles accepted by {@link formatCodecDescription}. */
export type CodecFormatStyle = "compact" | "shape" | "verbose";

/** A param codec plus the dynamic-segment kind that hosts it. */
export interface ParamDescription extends CodecDescription {
  readonly segmentKind: "catchall" | "optional-catchall" | "single";
}

/** Reflected shape of one defined route. */
export interface RouteDescription {
  readonly params: Readonly<Record<string, ParamDescription>>;
  readonly path: string;
  readonly router: RouterKind;
  readonly search: SearchDescription;
  /**
   * The route's `trailingSlash` option exactly as defined: present whenever
   * the config set it, `false` included, and absent when it was left unset.
   * An explicit opt-out stays distinguishable from the R6 default, so a
   * future app-wide default can be reflected without widening this type.
   */
  readonly trailingSlash?: boolean;
}

/**
 * The `search:` slot's three shapes: absent config, a codec map, or the
 * rawSearch escape hatch (whose schema is a black box — Standard Schema
 * carries no introspectable structure, so `raw` is all there is to say).
 */
export type SearchDescription =
  | {
      readonly keys: Readonly<Record<string, CodecDescription>>;
      readonly kind: "codecs";
    }
  | { readonly kind: "none" }
  | { readonly kind: "raw" };

/**
 * A codec's `"shape"`-style label for decode-issue enrichment. `forceMany`
 * renders the repeated form (`integer[]`) for segment-level catch-all
 * issues, whose codec describes ONE element (the same forced-arity move as
 * render.ts's catch-all params). Exported for path.ts/search.ts and — via
 * the `paramour/internal` tooling entry — for devtools' synthesized issues,
 * never from the package barrel.
 */
export function codecShapeLabel(codec: AnyCodec, forceMany = false): string {
  const description = describeCodec(codec);
  return formatCodecDescription(
    forceMany ? { ...description, arity: "many" } : description,
    "shape",
  );
}

/**
 * Reflects a codec into plain data. This is the public face of the
 * `~`-prefixed metadata: user code reads descriptions, never the props.
 */
export function describeCodec(codec: AnyCodec): CodecDescription {
  const defaultValue = describeDefault(codec);
  const element = codec["~element"];
  const enumMembers = codec["~enumMembers"];
  return {
    arity: codec["~arity"],
    caught: codec["~caught"],
    ...(defaultValue === undefined ? {} : { defaultValue }),
    // Recursion terminates: composite nesting is bounded at construction —
    // csv rejects nested csv (CV2) and array rejects arity-many inners
    // (PP1), so the deepest legal chain is array<csv<scalar>>.
    ...(element === undefined ? {} : { element: describeCodec(element) }),
    ...(enumMembers === undefined ? {} : { enumMembers }),
    kind: codec["~kind"],
    ...(codec["~label"] === undefined ? {} : { label: codec["~label"] }),
    presence: codec["~presence"],
  };
}

/**
 * Reflects a defined route: params in path order (from `~segments`, the
 * define-time token cache), search per {@link SearchDescription}. Accepts
 * both router brands — reflection only needs the data core.
 */
export function describeRoute(route: AnyRoute): RouteDescription {
  const paramsConfig = route["~params"] as Readonly<Record<string, AnyCodec>>;
  const params: Record<string, ParamDescription> = {};
  for (const segment of route["~segments"]) {
    if (segment.kind === "static") continue;
    const codec = paramsConfig[segment.name];
    // Unreachable for routes built by the define constructors (they require
    // a codec for exactly the path's extracted param names); guards
    // hand-assembled objects.
    if (codec === undefined) continue;
    params[segment.name] = {
      ...describeCodec(codec),
      segmentKind: segment.kind,
    };
  }
  return {
    params,
    path: route.path,
    router: route["~router"],
    search: describeSearch(route["~search"] as SearchSlot),
    ...(route["~trailingSlash"] === undefined
      ? {}
      : { trailingSlash: route["~trailingSlash"] }),
  };
}

/**
 * One-line label for a {@link CodecDescription} — THE shared walk over the
 * description's fields, so every consumer (the devtools panel's shape
 * column, `paramour list`'s annotations) renders the same structure and a
 * future field lands everywhere at once. Two skins over one walk:
 *
 * - `"compact"`: `enum(asc|desc)? =asc catch`, `csv<enum(a|b)>`, `string[]`
 *   — `?` for optional presence, the default's wire form (`=3`) or `=ƒ()`
 *   for a factory default, bare `catch`.
 * - `"shape"`: the bare shape label with no presence/default/catch
 *   annotations — the form decode errors cite as an issue's `expected`.
 * - `"verbose"`: `enum(asc, desc) (optional) (default: asc) (catch)` —
 *   parenthesized annotations in fixed order: presence, default, catch.
 */
export function formatCodecDescription(
  description: CodecDescription,
  style: CodecFormatStyle,
): string {
  const memberSeparator = style === "verbose" ? ", " : "|";
  // A custom codec renders its label when it has one; otherwise its kind.
  const kindLabel = (
    part: Pick<CodecDescription, "enumMembers" | "kind" | "label">,
  ): string =>
    part.enumMembers === undefined
      ? (part.label ?? part.kind)
      : `enum(${part.enumMembers.join(memberSeparator)})`;
  // Composite labels: a one-key list wraps its element (`csv<integer>`); a
  // repeated-key list IS its element, pluralized (`integer[]`) — the
  // "array" kind never appears in a label, the `[]` carries it. The elision
  // keys on the kind, NOT arity: consumers force arity "many" onto
  // non-array descriptions (render.ts's catch-all params), where a csv
  // wrapper must survive as `csv<integer>[]`. Recursive so `array<csv<E>>`
  // renders `csv<E>[]`.
  const shapeLabel = (part: CodecDescription): string => {
    const base =
      part.element === undefined
        ? kindLabel(part)
        : part.kind === "array"
          ? shapeLabel(part.element)
          : `${part.kind}<${shapeLabel(part.element)}>`;
    return part.arity === "many" ? `${base}[]` : base;
  };
  let label = shapeLabel(description);
  if (style === "shape") return label;
  if (style === "compact") {
    if (description.presence === "optional") label += "?";
    if (description.defaultValue !== undefined) {
      label +=
        description.defaultValue.kind === "value"
          ? ` =${visibleWire(description.defaultValue.wire)}`
          : " =ƒ()";
    }
    if (description.caught) label += " catch";
    return label;
  }
  const notes: string[] = [];
  if (description.presence === "optional") notes.push("(optional)");
  if (description.defaultValue !== undefined) {
    notes.push(
      description.defaultValue.kind === "value"
        ? `(default: ${visibleWire(description.defaultValue.wire)})`
        : "(default: factory)",
    );
  }
  if (description.caught) notes.push("(catch)");
  return [label, ...notes].join(" ");
}

/**
 * Value-form defaults re-serialize the live value (the D8 ethos — never a
 * stale snapshot); a throwing serialize here means the default was mutated
 * into invalidity since define time, in which case the description degrades
 * to the factory arm rather than throwing from a read-only reflection call.
 */
function describeDefault(codec: AnyCodec): CodecDefaultDescription | undefined {
  const thunk = codec["~defaultValue"];
  if (thunk === undefined) return undefined;
  if (!codec["~defaultElides"]) return { kind: "factory" };
  try {
    return { kind: "value", wire: codec["~serializeElement"](thunk()) };
  } catch {
    return { kind: "factory" };
  }
}

function describeSearch(slot: SearchSlot): SearchDescription {
  // RawSearch's brand; codec maps never carry top-level `~` keys (SS2).
  if ("~kind" in slot && slot["~kind"] === "raw-search") return { kind: "raw" };
  const entries = Object.entries(slot as SearchConfig);
  if (entries.length === 0) return { kind: "none" };
  const keys: Record<string, CodecDescription> = {};
  for (const [key, codec] of entries) keys[key] = describeCodec(codec);
  return { keys, kind: "codecs" };
}

/**
 * A default's wire form as label text. Bare, an empty wire would vanish
 * (`(default: )`) and edge whitespace would be invisible, so those are quoted.
 */
function visibleWire(wire: string): string {
  return wire === "" || wire !== wire.trim() ? JSON.stringify(wire) : wire;
}
