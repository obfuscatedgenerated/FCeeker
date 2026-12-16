import {naive_sa_builder} from "./naive";
import {doubling_sa_builder} from "./doubling";

type Builder = (codepoints: Uint32Array) => number[];

export class SuffixArray {
    readonly #codepoints: Uint32Array;
    readonly #suffixes: number[];
    // TODO lcp

    constructor(codepoints: Uint32Array, builder: Builder = doubling_sa_builder) {
        this.#codepoints = codepoints;
        this.#suffixes = builder(codepoints);
    }

    get suffixes() {
        return this.#suffixes;
    }

    get codepoints() {
        return this.#codepoints;
    }
}
