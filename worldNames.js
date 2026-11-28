export const WORLD_NAMES_PATH = '/api/rpg/world/names';
/** Longest seed used; a longer one is cut to this length. */
export const MAX_SEED_LENGTH = 128;
/**
 * Most place groups, and most people groups, in one request. Room for a
 * big map's realms and its features, a group per culture and feature
 * type; MAX_NAMES is what bounds the work.
 */
export const MAX_GROUPS = 512;
/** Longest `cultureKey` used; a longer one is cut to this length. */
export const MAX_CULTURE_KEY_LENGTH = 64;
/** Most names in one place group. */
export const MAX_PLACES_PER_GROUP = 100;
/**
 * Most names in a whole request, places and people together. Groups past
 * it are cut short, then dropped.
 */
export const MAX_NAMES = 1000;
