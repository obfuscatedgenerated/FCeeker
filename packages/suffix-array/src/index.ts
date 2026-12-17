import {doubling_sa_builder, type SABuilder} from "./sa_builder";
import {type LCPBuilder, naive_lcp_builder} from "./lcp_builder";

export class SuffixArray {
    readonly #codepoints: Uint32Array;
    readonly #suffixes: number[];
    readonly #lcp: number[];

    constructor(codepoints: Uint32Array, builders: {sa: SABuilder, lcp: LCPBuilder} = {
        sa: doubling_sa_builder,
        lcp: naive_lcp_builder
    }) {
        this.#codepoints = codepoints;
        this.#suffixes = builders.sa(codepoints);
        this.#lcp = builders.lcp(this.#suffixes, codepoints);
    }

    get suffixes() {
        return this.#suffixes;
    }

    get codepoints() {
        return this.#codepoints;
    }

    get lcp() {
        return this.#lcp;
    }
}
