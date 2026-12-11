/** biome-ignore-all lint/style/noNonNullAssertion: Array indices are checked */
import { BI } from ".";
import type { Range, TRange } from "./types";

export function merge(ranges: Range[]): Range[] {
	const sorted = ranges.sort((a, b) => a[0] - b[0]);
	const merged: Range[] = [];

	for (let i = 0; i < sorted.length; i++) {
		let [start, end] = sorted[i]!;

		if (merged.length > 0 && merged.at(-1)![1] >= end) {
			continue;
		}

		for (let j = i + 1; j < sorted.length; j++) {
			if (sorted[j]![0] <= end) {
				end = Math.max(end, sorted[j]![1]);
			}
		}

		merged.push([start, end]);
	}

	return merged;
}

export function mergeBigint(ranges: TRange<bigint>[]): TRange<bigint>[] {
	const merged: TRange<bigint>[] = [];
	const sorted = ranges.toSorted(BI.cmpRange);

	for (const [lo, hi] of sorted) {
		if (lo > hi) continue;

		const last = merged.at(-1);

		if (last !== undefined && lo <= last[1] + 1n) {
			merged[merged.length - 1] = [last[0], BI.max(hi, last[1])];
		} else {
			merged.push([lo, hi]);
		}
	}

	return merged;
}
