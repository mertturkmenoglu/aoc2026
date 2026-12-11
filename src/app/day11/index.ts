import { defineAocModule, numsAsBigInt, readLines } from "@/lib";

const lines: string[] = readLines("day11/input.txt");

function operate(acc: bigint, line: string): bigint {
	const isAdd = line.includes("+");
	const isCond = line.includes("if");
	const isLt = line.includes("<");
	const nums = numsAsBigInt(line);

	if (!isCond) {
		if (isAdd) {
			acc = acc + nums[0]!;
		} else {
			acc = nums[0]! - acc;
		}
	} else {
		if (isLt) {
			if (acc < nums[1]!) {
				if (isAdd) {
					acc = acc + nums[0]!;
				} else {
					acc = nums[0]! - acc;
				}
			}
		} else {
			if (acc > nums[1]!) {
				if (isAdd) {
					acc = acc + nums[0]!;
				} else {
					acc = nums[0]! - acc;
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
	exp1: 0,
	exp2: 0,
	sol1,
	sol2,
});
