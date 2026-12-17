import {describe, it, expect} from "vitest";
import * as builders from "../src/sa_builder";
import {naive_sa_builder} from "../src/sa_builder";
import {array_comparator} from "../src/util";
import {small_words, to_codepoints} from "./helpers";

const golden_cases: [string, number[]][] = [
    ["", []],
    ["a", [0]],
    ["abab", [2, 0, 3, 1]],
    ["banana", [5, 3, 1, 0, 4, 2]],
    ["aaaa", [3, 2, 1, 0]],
    ["abcabc", [3, 0, 4, 1, 5, 2]],
    ["mississippi", [10, 7, 4, 1, 0, 9, 8, 6, 3, 5, 2]],
    ["a😀b", [0, 2, 1]],
];

describe.each(Object.entries(builders))("%s builder", (_name, builder) => {
    it.each(golden_cases)("builds the suffix array of %j", (text, expected) => {
        expect([...builder(to_codepoints(text))]).toEqual(expected);
    });

    it("returns a permutation of all positions", () => {
        for (const word of small_words) {
            const codepoints = to_codepoints(word);
            const sorted_positions = [...builder(codepoints)].sort((first, second) => first - second);

            expect(sorted_positions, word).toEqual(Array.from({length: codepoints.length}, (_, idx) => idx));
        }
    });

    it("orders suffixes strictly increasing", () => {
        for (const word of small_words) {
            const codepoints = to_codepoints(word);
            const positions = [...builder(codepoints)];

            for (let idx = 1; idx < positions.length; idx++) {
                const previous = codepoints.subarray(positions[idx - 1]!);
                const current = codepoints.subarray(positions[idx]!);

                expect(array_comparator(previous, current), `${word} at ${idx}`).toBeLessThan(0);
            }
        }
    });

    it("matches the naive builder", () => {
        for (const word of small_words) {
            const codepoints = to_codepoints(word);

            expect([...builder(codepoints)], word).toEqual([...naive_sa_builder(codepoints)]);
        }
    });
});
