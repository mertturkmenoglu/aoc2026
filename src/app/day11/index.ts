import { defineAocModule, numsAsBigInt, readLines } from "@/lib";

type B = [bigint, bigint];
const lines: string[] = readLines("day11/input.txt");

function parse(
	line: string,
): [boolean, bigint, "<" | ">" | null, bigint | null] {
	const nums = numsAsBigInt(line);

	return [
		line.includes("+"),
		nums[0]!,
		line.includes("if") ? (line.includes("<") ? "<" : ">") : null,
		nums[1] ?? null,
	];
}

function operate(acc: bigint, line: string): bigint {
	const [isAdd, fst, cond, snd] = parse(line);

	if ((cond === "<" && !(acc < snd!)) || (cond === ">" && !(acc > snd!))) {
		return acc;
	}

	acc = isAdd ? acc + fst : fst - acc;

	return acc;
}

function sol1(): bigint {
	return lines.reduce((acc, x) => {
		return operate(acc, x);
	}, 2026n);
}

const bigIntMax = (...args: bigint[]) => args.reduce((m, e) => (e > m ? e : m));
const bigIntMin = (...args: bigint[]) => args.reduce((m, e) => (e < m ? e : m));

function merge(ranges: B[]): B[] {
	const merged: B[] = [];
	const sorted = ranges.toSorted((a, b) =>
		a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0,
	);

	for (const [lo, hi] of sorted) {
		if (lo > hi) continue;

		const last = merged.at(-1);

		if (last !== undefined && lo <= last[1] + 1n) {
			merged[merged.length - 1] = [last[0], bigIntMax(hi, last[1])];
		} else {
			merged.push([lo, hi]);
		}
	}

	return merged;
}

function sol2(): bigint {
	let ranges: B[] = [[2026n, 2026n]];

	for (const [isAdd, x, cond, y] of lines.map(parse).toReversed()) {
		const preds: B[] = [];

		for (const [lo, hi] of ranges) {
			let [a, b] = [0n, 0n];

			if (isAdd) {
				a = lo - x;
				b = hi - x;
			} else {
				a = x - hi;
				b = x - lo;
			}

			if (cond === null) {
				preds.push([a, b]);
				continue;
			}

			if (cond === "<") {
				preds.push([a, bigIntMin(b, y! - 1n)]);
				preds.push([bigIntMax(lo, y!), hi]);
			} else {
				preds.push([bigIntMax(a, y! + 1n), b]);
				preds.push([lo, bigIntMin(hi, y!)]);
			}
		}

		ranges = merge(preds);
	}

	let acc = 0n;
	console.log(ranges.length);

	for (const [lo, hi] of ranges) {
		acc += hi - lo + 1n;
	}

	return acc;
}

export default defineAocModule({
	day: 11,
	exp1: 223195049n,
	exp2: 193748001368218n,
	sol1,
	sol2,
});
