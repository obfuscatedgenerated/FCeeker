import {describe, it, expect} from "vitest";
import {naive_sa_builder} from "../src/sa_builder";
import * as lcp_builders from "../src/lcp_builder";
import {naive_lcp_builder} from "../src/lcp_builder";
import {to_codepoints, small_words} from "./helpers";

const golden_cases: [string, number[]][] = [
    ["", []],
    ["a", [0]],
    ["abab", [0, 2, 0, 1]],
    ["banana", [0, 1, 3, 0, 0, 2]],
    ["aaaa", [0, 1, 2, 3]],
    ["abcabc", [0, 3, 0, 2, 0, 1]],
    ["mississippi", [0, 1, 1, 4, 0, 0, 1, 0, 2, 1, 3]],
    ["a😀b", [0, 0, 0]],
];

// counts shared starting letters directly, independent of any builder
const common_prefix_length = (codepoints: Uint32Array, start_a: number, start_b: number) => {
    let length = 0;
    while (
        start_a + length < codepoints.length &&
        start_b + length < codepoints.length &&
        codepoints[start_a + length] === codepoints[start_b + length]
        ) {
        length++;
    }

    return length;
};

describe.each(Object.entries(lcp_builders))("%s lcp builder", (_name, lcp_builder) => {
    it.each(golden_cases)("builds the lcp array of %j", (text, expected) => {
        const codepoints = to_codepoints(text);

        expect([...lcp_builder(naive_sa_builder(codepoints), codepoints)]).toEqual(expected);
    });

    it("has one entry per suffix, starting with 0", () => {
        for (const word of small_words) {
            const codepoints = to_codepoints(word);
            const lcp = lcp_builder(naive_sa_builder(codepoints), codepoints);

            expect(lcp.length, word).toBe(codepoints.length);
            if (lcp.length > 0) {
                expect(lcp[0], word).toBe(0);
            }
        }
    });

    it("matches a direct comparison of neighbouring suffixes", () => {
        for (const word of small_words) {
            const codepoints = to_codepoints(word);
            const suffix_array = naive_sa_builder(codepoints);
            const lcp = lcp_builder(suffix_array, codepoints);

            for (let index = 1; index < suffix_array.length; index++) {
                const expected = common_prefix_length(codepoints, suffix_array[index - 1]!, suffix_array[index]!);

                expect(lcp[index], `${word} at ${index}`).toBe(expected);
            }
        }
    });

    it("matches the naive lcp builder", () => {
        for (const word of small_words) {
            const codepoints = to_codepoints(word);
            const suffix_array = naive_sa_builder(codepoints);

            expect([...lcp_builder(suffix_array, codepoints)], word).toEqual([...naive_lcp_builder(suffix_array, codepoints)]);
        }
    });
});
