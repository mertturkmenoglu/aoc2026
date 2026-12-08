import { defineAocModule, readLines } from "@/lib";

const lines: string[] = readLines("day08/input.txt");

function parse(): [string, number, number] {
	const [seed, start, end] = lines.map((x) => x.split(": ").at(-1)!);
	return [seed!, +start!, +end!];
}

function sol1(): string {
	let [seed, start, len] = parse();
	let n = 1;

	while (seed.length < start + len + 1) {
		const slice = seed.slice(n - 1, n - 1 + n);
		const rev = slice.split("").toReversed().join("");
		seed = seed + rev;
		n++;
	}

	return seed.slice(start - 1, start - 1 + len);
}

function getCharAt(seed: string, i: number) {
	while (i > seed.length) {
		const offset = i - seed.length;
		const step = Math.round(Math.sqrt(2 * offset));
		i = Math.floor((step * (step + 3)) / 2) - offset;
	}

	return seed[i - 1]!;
}

function sol2(): string {
	let [seed, start, len] = parse();
	start += 100_000_000_000_000;

	let password = "";

	for (let i = start; i < start + len; i++) {
		password += getCharAt(seed, i);
	}

	return password;
}

export default defineAocModule({
	day: 8,
	exp1: "pwdqrbdgkpbqrgkp",
	exp2: "pwrgkbpwdqrggdbp",
	sol1,
	sol2,
});
