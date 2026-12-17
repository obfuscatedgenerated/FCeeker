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

    get suffixes(): readonly number[] {
        return this.#suffixes;
    }

    get codepoints(): Readonly<Uint32Array> {
        return this.#codepoints;
    }

    get lcp(): readonly number[] {
        return this.#lcp;
    }

    *distinct_factors() {
        // empty word
        yield {start: 0, length: 0};

        const n = this.#codepoints.length;

        // iterate suffixes
        for (let suffix_idx = 0; suffix_idx < n; suffix_idx++) {
            const suffix_start = this.#suffixes[suffix_idx]!;
            const suffix_length = n - suffix_start;
            const suffix_lcp = this.#lcp[suffix_idx]!;

            // iterate all prefixes of the current suffix
            for (let factor_length = suffix_lcp + 1; factor_length <= suffix_length; factor_length++) {
                yield {start: suffix_start, length: factor_length};
            }
        }
    }

    get n_factors() {
        const lcp_sum = this.#lcp.reduce((acc, curr) => acc + curr, 0);
        const n = this.#codepoints.length;

        return (1 + (n * (n + 1) / 2)) - lcp_sum;
    }
}
