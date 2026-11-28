/**
 * Every culture the name generators know, by id, and the groups the forms
 * list them in. Only ids: the name lists stay on the server.
 */
export declare const FANTASY_CULTURE_OPTIONS: readonly ["elven", "orcish", "goblin", "dwarven"];
export declare const REAL_CULTURE_OPTIONS: readonly ["american", "british", "french", "norwegian", "german", "mexican", "korean", "japanese", "chinese", "thai", "italian", "persian", "polynesian", "mesoamerican", "egyptian", "indian", "jewish", "filipino", "irish", "swahili", "greek", "russian", "croatian", "cowboy", "biblical", "nigerian", "medieval_dog", "polish", "old_norse", "latin", "arabic", "mongolian", "lakota"];
export declare const SCI_FI_CULTURE_OPTIONS: readonly ["blue_skinned_space_babe", "space_orc", "tropey_human", "insect_aliens"];
export declare const CULTURE_OPTIONS: readonly ["elven", "orcish", "goblin", "dwarven", "american", "british", "french", "norwegian", "german", "mexican", "korean", "japanese", "chinese", "thai", "italian", "persian", "polynesian", "mesoamerican", "egyptian", "indian", "jewish", "filipino", "irish", "swahili", "greek", "russian", "croatian", "cowboy", "biblical", "nigerian", "medieval_dog", "polish", "old_norse", "latin", "arabic", "mongolian", "lakota", "blue_skinned_space_babe", "space_orc", "tropey_human", "insect_aliens"];
export type CultureOption = (typeof CULTURE_OPTIONS)[number];
/** The cultures in each group of the form's culture list. */
export declare const CULTURE_CATEGORIES: {
    readonly fantasy: readonly ["elven", "orcish", "goblin", "dwarven"];
    readonly real: readonly ["american", "british", "french", "norwegian", "german", "mexican", "korean", "japanese", "chinese", "thai", "italian", "persian", "polynesian", "mesoamerican", "egyptian", "indian", "jewish", "filipino", "irish", "swahili", "greek", "russian", "croatian", "cowboy", "biblical", "nigerian", "medieval_dog", "polish", "old_norse", "latin", "arabic", "mongolian", "lakota"];
    readonly 'sci-fi': readonly ["blue_skinned_space_babe", "space_orc", "tropey_human", "insect_aliens"];
};
export type CultureCategory = keyof typeof CULTURE_CATEGORIES;
/**
 * Cultures that traditionally use no family names. They have no family list
 * (familyNames.ts), and a name that would take its family name from one of
 * them is the given name alone (identity.ts).
 */
export declare const CULTURES_WITHOUT_FAMILY_NAMES: readonly ["mongolian", "lakota"];
