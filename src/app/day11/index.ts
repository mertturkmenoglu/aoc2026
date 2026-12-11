import { BI, defineAocModule, numsAsBigInt, Range, readLines } from "@/lib";

type B = [bigint, bigint];
const lines = readLines("day11/input.txt");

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

function sol2(): bigint {
	let ranges: B[] = [[2026n, 2026n]];

	for (const [isAdd, x, cond, y] of lines.map(parse).toReversed()) {
		const preds: B[] = [];

		for (const [lo, hi] of ranges) {
			const [a, b] = isAdd ? [lo - x, hi - x] : [x - hi, x - lo];

			if (cond === null) {
				preds.push([a, b]);
				continue;
			}

			if (cond === "<") {
				preds.push([a, BI.min(b, y! - 1n)]);
				preds.push([BI.max(lo, y!), hi]);
			} else {
				preds.push([BI.max(a, y! + 1n), b]);
				preds.push([lo, BI.min(hi, y!)]);
			}
		}

		ranges = Range.mergeBigint(preds);
	}

	return ranges.reduce((acc, [lo, hi]) => acc + hi - lo + 1n, 0n);
}

export default defineAocModule({
	day: 11,
	exp1: 223195049n,
	exp2: 193748001368218n,
	sol1,
	sol2,
});
