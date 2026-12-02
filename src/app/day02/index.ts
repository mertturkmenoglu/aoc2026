import { defineAocModule, readLines } from "@/lib";

const lines: string[] = readLines("day02/input.txt");

function getNumerical(ch: string, flag = false): number {
	if (ch === "r") return flag ? 6 : 0;
	if (ch === "o") return 1;
	if (ch === "y") return 2;
	if (ch === "g") return 3;
	if (ch === "b") return 4;
	if (ch === "v") return 5;
	throw new Error(`unknown char: ${ch}`);
}

function runProgram(program: string[]): number {
	let dist = 0;
	let curr = 0;

	for (const nextWaypoint of program) {
		const next = getNumerical(nextWaypoint);

		if (curr < next) {
			dist += next - curr;
			curr = next;
		} else {
			const diff = 6 - (curr - next);
			dist += diff;
			curr = next;
		}
	}

	return dist;
}

function sol1(): number {
	const program = lines[0]!.split("");
	return runProgram(program);
}

function sol2(): number {
	const program = lines[0]!.split("");
	const sorted = program.sort(
		(a, b) => getNumerical(b, true) - getNumerical(a, true),
	);

	return runProgram(sorted);
}

export default defineAocModule({
	day: 2,
	exp1: 3546,
	exp2: 5761,
	sol1,
	sol2,
});
