/**
 * Every culture the name generators know, by id, and the groups the forms
 * list them in. Only ids: the name lists stay on the server.
 */
// Culture groups. Order within a group doesn't matter: the forms sort each
// group by label.
export const FANTASY_CULTURE_OPTIONS = [
    'elven',
    'orcish',
    'goblin',
    'dwarven',
];
export const REAL_CULTURE_OPTIONS = [
    'american',
    'british',
    'french',
    'norwegian',
    'german',
    'mexican',
    'korean',
    'japanese',
    'chinese',
    'thai',
    'italian',
    'persian',
    'polynesian',
    'mesoamerican',
    'egyptian',
    'indian',
    'jewish',
    'filipino',
    'irish',
    'swahili',
    'greek',
    'russian',
    'croatian',
    'cowboy',
    'biblical',
    'nigerian',
    'medieval_dog',
    'polish',
    'old_norse',
    'latin',
    'arabic',
    'mongolian',
    'lakota',
];
export const SCI_FI_CULTURE_OPTIONS = [
    'blue_skinned_space_babe',
    'space_orc',
    'tropey_human',
    'insect_aliens',
];
export const CULTURE_OPTIONS = [
    ...FANTASY_CULTURE_OPTIONS,
    ...REAL_CULTURE_OPTIONS,
    ...SCI_FI_CULTURE_OPTIONS,
];
/** The cultures in each group of the form's culture list. */
export const CULTURE_CATEGORIES = {
    fantasy: FANTASY_CULTURE_OPTIONS,
    real: REAL_CULTURE_OPTIONS,
    'sci-fi': SCI_FI_CULTURE_OPTIONS,
};
/**
 * Cultures that traditionally use no family names. They have no family list
 * (familyNames.ts), and a name that would take its family name from one of
 * them is the given name alone (identity.ts).
 */
export const CULTURES_WITHOUT_FAMILY_NAMES = [
    'mongolian',
    'lakota',
];
