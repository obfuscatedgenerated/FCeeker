export const naive_lcp_builder = (suffix_array: number[], codepoints: Uint32Array): number[] => {
    const n = codepoints.length;
    const lcp = Array.from({length: n}, () => 0)

    for (let sa_idx = 1; sa_idx < n; sa_idx++) {
        const current = suffix_array[sa_idx]!;
        const current_len = n - current;
        const read_current = (idx: number) => codepoints[idx + current];

        const prev = suffix_array[sa_idx - 1]!;
        const prev_len = n - prev;
        const read_prev = (idx: number) => codepoints[idx + prev];

        const smallest_len = Math.min(current_len, prev_len);

        let common_prefix = 0;
        for (let char_idx = 0; char_idx < smallest_len; char_idx++) {
            if (read_current(char_idx) !== read_prev(char_idx)) {
                break;
            }

            common_prefix++;
        }

        lcp[sa_idx] = common_prefix;
    }

    return lcp;
}
