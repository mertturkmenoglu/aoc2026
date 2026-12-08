import { defineAocModule, readLines } from "@/lib";

const lines: string[] = readLines("day08/input.txt");

function parse(): [string, number, number] {
	const seed = lines[0]!.split(": ").at(-1)!;
	const start = +lines[1]!.split(": ").at(-1)!;
	const len = +lines[2]!.split(": ").at(-1)!;
	return [seed, start, len];
}

function sol1(): string {
	let [seed, start, len] = parse();
	let n = 1;

	while (seed.length < start + len + 1) {
		console.log(seed.length);
		const slice = seed.slice(n - 1, n - 1 + n);
		const rev = slice.split("").toReversed().join("");
		seed = seed + rev;
		n++;
	}

	const result = seed.slice(start - 1, start - 1 + len);

	return result;
}

function sol2(): number {
	return 0;
}

export default defineAocModule({
	day: 8,
	exp1: "pwdqrbdgkpbqrgkp",
	exp2: 0,
	sol1,
	sol2,
});
