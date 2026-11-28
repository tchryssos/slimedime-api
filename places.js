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
