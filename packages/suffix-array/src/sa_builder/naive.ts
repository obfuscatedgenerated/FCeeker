import {suffix_comparator} from "../util";

export const naive_sa_builder = (codepoints: Uint32Array) => {
    const n = codepoints.length;

    const suffixes: number[] = Array.from({length: n}, (_, idx) => idx);
    return suffixes.sort(suffix_comparator(codepoints));
}
