export const to_codepoints = (text: string) =>
    Uint32Array.from(Array.from(text, char => char.codePointAt(0)!));

export const all_words = (alphabet: string[], max_length: number): string[] => {
    const all_generated_words = [""];
    let current_length_words = [""];

    for (let length = 1; length <= max_length; length++) {
        current_length_words = current_length_words.flatMap(prefix => alphabet.map(letter => prefix + letter));
        all_generated_words.push(...current_length_words);
    }

    return all_generated_words;
};

export const small_words = [
    ...all_words(["a", "b"], 8),
    ...all_words(["a", "b", "c"], 5),
    "😀a😀", "a😀a😀", "\uFFFF😀", "😀\uFFFF",
];
