import { defineAocModule, readLines } from "@/lib";

const lines: string[] = readLines("day01/input.txt");

function getCounts() {
	const ids = lines.map((line) => +line);
	const counts = new Map<number, number>();

	for (const id of ids) {
		const count = counts.get(id) ?? 0;
		counts.set(id, count + 1);
	}

	return [...counts.entries()];
}

function sol1(): number {
	const pairs = getCounts();
	const sorted = pairs.sort((a, b) => b[1] - a[1]);
	const fst = sorted[0]![0];
	const snd = sorted[1]![0];
	const thr = sorted[2]![0];

	return fst * snd * thr;
}

function sol2(): number {
	const pairs = getCounts();
	const sorted = pairs.sort((a, b) => a[1] - b[1]);
	const fst = sorted[0]![0];
	const snd = sorted[1]![0];
	const thr = sorted[2]![0];

	return fst * snd * thr;
}

export default defineAocModule({
	day: 1,
	exp1: 164_978_112,
	exp2: 115_458_408,
	sol1,
	sol2,
});
