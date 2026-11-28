/**
 * What an affix says about a place, where it says anything. Callers (a map
 * generator, or a "on a lake" checkbox) narrow a culture's affixes by tag;
 * asking for no tags means any affix will do. See docs/place-names.md in slimedime.
 */
export declare const PLACE_TAGS: readonly ["coast", "river", "lake", "ford", "bridge", "hill", "mountain", "fort", "forest", "holy", "new", "generic"];
export type PlaceTag = (typeof PLACE_TAGS)[number];
/**
 * Natural features a place group can name instead of settlements: the
 * name is a bare stem in a form for the feature ("Lake Velmar", "Velmar
 * Mountains"), in English for now. Names carry no article; add "the"
 * where a sentence wants one. See docs/place-names.md in slimedime.
 */
export declare const FEATURE_TYPES: readonly ["sea", "lake", "river", "range", "forest", "plains", "desert", "marsh", "tundra", "ice", "peak", "volcano", "crater", "rift", "spire", "chasm"];
export type FeatureType = (typeof FEATURE_TYPES)[number];
