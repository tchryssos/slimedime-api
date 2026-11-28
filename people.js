/** How a full name is put together from its given and family names. */
export const NAME_SHAPES = [
    'givenFirst',
    'familyFirst',
    'givenOnly',
    'familyOnly',
];
/**
 * Punctuation a name is dressed in: an apostrophe (asari), a hyphen
 * (wiscansin) or a full stop and space (fitzgerald), at the start, at the
 * end (Reverse) or throughout (Extreme).
 */
export const NAME_STYLES = [
    'none',
    'wiscansin',
    'wiscansinReverse',
    'wiscansinExtreme',
    'asari',
    'asariReverse',
    'asariExtreme',
    'fitzgerald',
    'fitzgeraldDouble',
    'fitzgeraldReverse',
    'fitzgeraldExtreme',
];
export const GENDER_EXPRESSIONS = ['masc', 'fem', 'non-binary'];
export const CULTURE_MIX_MODES = ['sequential', 'blended'];
/** Most people one request, or one world names group, can ask for. */
export const MAX_PEOPLE_PER_REQUEST = 25;
