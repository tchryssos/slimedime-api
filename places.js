/**
 * What an affix says about a place, where it says anything. Callers (a map
 * generator, or a "on a lake" checkbox) narrow a culture's affixes by tag;
 * asking for no tags means any affix will do. See docs/place-names.md in slimedime.
 */
export const PLACE_TAGS = [
    'coast',
    'river',
    'lake',
    'ford',
    'bridge',
    'hill',
    'mountain',
    'fort',
    'forest',
    'holy',
    'new',
    'generic',
];
/**
 * Natural features a place group can name instead of settlements: the
 * name is a bare stem in a form for the feature ("Lake Velmar", "Velmar
 * Mountains"), in English for now. The specific types (tarn, jungle,
 * dunes...) keep their generic word among their forms ("Lake", "Forest",
 * "Desert"), so they add variety without always reaching for the rarer
 * word. Names carry no article; add "the"
 * where a sentence wants one. See docs/place-names.md in slimedime.
 */
export const FEATURE_TYPES = [
    'sea',
    'ocean',
    'bay',
    'gulf',
    'lake',
    'tarn',
    'river',
    'creek',
    'range',
    'forest',
    'jungle',
    'taiga',
    'plains',
    'savanna',
    'steppe',
    'heath',
    'desert',
    'dunes',
    'waste',
    'marsh',
    'bog',
    'swamp',
    'tundra',
    'ice',
    'island',
    'isles',
    'peak',
    'pass',
    'volcano',
    'crater',
    'rift',
    'spire',
    'chasm',
];
