/** biome-ignore-all lint/complexity/useMathMinMax: false positive */

import type { TRange } from "./types";

export function max(...args: bigint[]) {
	return args.reduce((m, e) => (e > m ? e : m));
}

export function min(...args: bigint[]) {
	return args.reduce((m, e) => (e < m ? e : m));
}

export function cmp(a: bigint, b: bigint) {
	if (a < b) return -1;
	if (a > b) return 1;
	return 0;
}

export function cmpRange(a: TRange<bigint>, b: TRange<bigint>) {
	return cmp(a[0], b[0]);
}
