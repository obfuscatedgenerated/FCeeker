export const array_comparator = (a: Uint32Array, b: Uint32Array) => {
    const n = Math.min(a.length, b.length);

    for (let i = 0; i < n; i++) {
        const diff = a[i]! - b[i]!;
        if (diff !== 0) {
            return diff;
        }
    }

    return a.length - b.length;
}

export const suffix_comparator = (codepoints: Uint32Array) =>
    (i: number, j: number) => array_comparator(codepoints.subarray(i), codepoints.subarray(j));
