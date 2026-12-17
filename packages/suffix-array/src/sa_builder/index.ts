export {naive_sa_builder} from "./naive";
export {doubling_sa_builder} from "./doubling";

export type SABuilder = (codepoints: Uint32Array) => number[];
