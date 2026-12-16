import {describe, it, expect} from "vitest";
import {naive_sa_builder} from "../src/naive";
import {array_comparator} from "../src/util";
import {doubling_sa_builder} from "../src/doubling";

const builders = {
    naive: naive_sa_builder,
    doubling: doubling_sa_builder,
};

const to_codepoints = (text: string) =>
    Uint32Array.from(Array.from(text, char => char.codePointAt(0)!));

const all_words = (alphabet: string[], max_length: number): string[] => {
    const words = [""];
    let words_of_length = [""];

    for (let length = 1; length <= max_length; length++) {
        words_of_length = words_of_length.flatMap(prefix => alphabet.map(letter => prefix + letter));
        words.push(...words_of_length);
    }

    return words;
};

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

const small_words = [
    ...all_words(["a", "b"], 8),
    ...all_words(["a", "b", "c"], 5),
    "😀a😀", "a😀a😀", "\uFFFF😀", "😀\uFFFF",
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
