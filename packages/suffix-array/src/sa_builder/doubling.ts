const pair_comparator = (a: [number, number], b: [number, number]) => {
    const [first_a, second_a] = a;
    const [first_b, second_b] = b;

    if (first_a !== first_b) {
        return first_a - first_b;
    }

    return second_a - second_b;
}

export const doubling_sa_builder = (codepoints: Uint32Array) => {
    const n = codepoints.length;
    if (n === 0) {
        return [];
    }

    let order: number[] = Array.from({length: n}, (_, idx) => idx);

    // rank of the first k letters from i, as in the index in the sorted order of the block of size k (ties share a rank)
    // (e.g. for k = 1, it's just the letter itself, past that it's a compressed index)
    let k = 1;
    let ranks: number[] = Array.from(codepoints);

    while (true) {
        const pairs: [number, number][] = [];

        // pair each suffix's rank with the rank of the following suffix (stepping in increments of k)
        for (let i = 0; i < n; i++) {
            const rank = ranks[i]!;

            let second = -1;
            let second_idx = i + k;
            if (second_idx < n) {
                second = ranks[second_idx]!;
            }

            pairs[i] = [rank, second];
        }

        // sort the suffixes by their combined blocks
        order.sort((a, b) => pair_comparator(pairs[a]!, pairs[b]!));

        // compute new ranks by comparing pairs, in which equivalent pairs share the same rank, and a differing pair adds 1 to the previous rank
        const new_ranks: number[] = new Array(n);
        for (let order_idx = 0; order_idx < n; order_idx++) {
            const pos = order[order_idx]!;

            if (order_idx === 0) {
                new_ranks[pos] = 0;
                continue;
            }

            const prev_pos = order[order_idx - 1]!;

            const pair = pairs[pos]!;
            const prev_pair = pairs[prev_pos]!;
            const pairs_differ = pair_comparator(pair, prev_pair) !== 0;

            const prev_rank = new_ranks[prev_pos]!;
            new_ranks[pos] = prev_rank + (pairs_differ ? 1 : 0);
        }

        ranks = new_ranks;

        if (ranks[order[n - 1]!] === n - 1) {
            // every rank is different, so the order is final
            return order;
        }

        k *= 2;
    }
}