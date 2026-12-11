import { defineAocModule, numsAsBigInt, readLines } from "@/lib";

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

	if (cond === null) {
		if (isAdd) {
			acc = acc + fst;
		} else {
			acc = fst - acc;
		}
	} else {
		if (cond === "<") {
			if (acc < snd!) {
				if (isAdd) {
					acc = acc + fst;
				} else {
					acc = fst - acc;
				}
			}
		} else {
			if (acc > snd!) {
				if (isAdd) {
					acc = acc + fst;
				} else {
					acc = fst - acc;
				}
			}
		}
	}

	return acc;
}

function sol1(): bigint {
	let acc = 2026n;

	for (const line of lines) {
		acc = operate(acc, line);
	}

	return acc;
}

function sol2(): number {
	return 0;
}

export default defineAocModule({
	day: 11,
	exp1: 223195049n,
	exp2: 0,
	sol1,
	sol2,
});
