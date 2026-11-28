/**
 * The person generator's options, as requests name them.
 */
import type { CultureOption } from './cultures.js';
/** How a full name is put together from its given and family names. */
export declare const NAME_SHAPES: readonly ["givenFirst", "familyFirst", "givenOnly", "familyOnly"];
export type NameShape = (typeof NAME_SHAPES)[number];
/**
 * Punctuation a name is dressed in: an apostrophe (asari), a hyphen
 * (wiscansin) or a full stop and space (fitzgerald), at the start, at the
 * end (Reverse) or throughout (Extreme).
 */
export declare const NAME_STYLES: readonly ["none", "wiscansin", "wiscansinReverse", "wiscansinExtreme", "asari", "asariReverse", "asariExtreme", "fitzgerald", "fitzgeraldDouble", "fitzgeraldReverse", "fitzgeraldExtreme"];
export type NameStyle = (typeof NAME_STYLES)[number];
export declare const GENDER_EXPRESSIONS: readonly ["masc", "fem", "non-binary"];
export type GenderExpression = (typeof GENDER_EXPRESSIONS)[number];
export declare const CULTURE_MIX_MODES: readonly ["sequential", "blended"];
export type CultureMixMode = (typeof CULTURE_MIX_MODES)[number];
/** Most people one request, or one world names group, can ask for. */
export declare const MAX_PEOPLE_PER_REQUEST = 25;
/**
 * The person generator's form values. Every field is optional: a missing or
 * unknown value falls back to a random or default one.
 */
export interface PersonRequest {
    baseCultureOne?: CultureOption;
    baseCultureTwo?: CultureOption;
    /** The given name's style, then the family name's. */
    nameStyles?: [NameStyle, NameStyle];
    nameShape?: NameShape;
    genderExpression?: GenderExpression;
    mixCultures?: boolean;
    cultureMixMode?: CultureMixMode;
    /** 1 to MAX_PEOPLE_PER_REQUEST. Defaults to 1. */
    count?: number;
    /** Leave out full names already in the batch. Defaults to true. */
    unique?: boolean;
}
export interface PersonIdentity {
    fullName: string;
    genderExpression: GenderExpression;
}
