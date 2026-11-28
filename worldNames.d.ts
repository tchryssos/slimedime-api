/**
 * `POST /api/rpg/world/names`: names for a whole generated world or map in
 * one request. docs/world-names.md in slimedime describes it in full.
 */
import type { CultureCategory, CultureOption } from './cultures.js';
import type { PersonIdentity, PersonRequest } from './people.js';
import type { FeatureType, PlaceTag } from './places.js';
export declare const WORLD_NAMES_PATH = "/api/rpg/world/names";
/** Longest seed used; a longer one is cut to this length. */
export declare const MAX_SEED_LENGTH = 128;
/**
 * Most place groups, and most people groups, in one request. Room for a
 * big map's realms and its features, a group per culture and feature
 * type; MAX_NAMES is what bounds the work.
 */
export declare const MAX_GROUPS = 512;
/** Longest `cultureKey` used; a longer one is cut to this length. */
export declare const MAX_CULTURE_KEY_LENGTH = 64;
/** Most names in one place group. */
export declare const MAX_PLACES_PER_GROUP = 100;
/**
 * Most names in a whole request, places and people together. Groups past
 * it are cut short, then dropped.
 */
export declare const MAX_NAMES = 1000;
/**
 * Which cultures a group that leaves out its culture may pick: `allow`
 * (every culture when left out) minus `exclude`. A filter that leaves
 * nothing allows every culture.
 */
export interface CultureFilter {
    allow?: (CultureCategory | CultureOption)[];
    exclude?: (CultureCategory | CultureOption)[];
}
export interface PlaceGroupRequest extends CultureKeyed {
    /** Left out, the group picks one from the request's `cultures`. */
    culture?: CultureOption;
    /** 1 to MAX_PLACES_PER_GROUP. Defaults to 1. */
    count?: number;
    /** Narrow the affixes to these meanings. */
    tags?: PlaceTag[];
    /**
     * Names with no prefix or suffix, just the generated stem: for whole
     * lands, where "Creek" or "Mount" would describe a spot.
     */
    bare?: boolean;
    /**
     * Name natural features of this type instead of settlements: "Lake
     * Velmar", "Velmar Mountains". Tags and `bare` don't apply.
     */
    feature?: FeatureType;
    /**
     * The group's features stand out on their map (the biggest of their
     * kind, say): about half the time each takes a great form where its
     * type has them ("Great Velmar Lake", "Grand Velmar Range", now and
     * then just "Great Sea"). Only with `feature`.
     */
    great?: boolean;
}
/**
 * Groups that leave out their culture each pick one from the pool. Groups
 * with the same `cultureKey`, places and people alike, pick together and
 * get the same one: a realm's name, its towns and its rulers, say.
 */
export interface CultureKeyed {
    cultureKey?: string;
}
/** A people group: the person generator's form values, and a culture key. */
export interface PeopleGroupRequest extends PersonRequest, CultureKeyed {
}
export interface WorldNamesRequest {
    /** The same seed and groups give the same names. */
    seed: string;
    cultures?: CultureFilter;
    places?: PlaceGroupRequest[];
    /**
     * The person generator's form values, one group each. A group without a
     * culture picks one from `cultures` for the whole group.
     */
    people?: PeopleGroupRequest[];
}
export interface WorldNamesResponse {
    /** One list per place group, in request order. */
    places: string[][];
    /** One list per people group, in request order. */
    people: PersonIdentity[][];
}
