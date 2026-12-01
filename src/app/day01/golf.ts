import { defineAocModule, type Pos, type Pos3, readLines } from "@/lib";

const L = readLines("day01/input.txt").map((x) => +x);
const E = (A: Pos[]) => A.slice(0, 3).map((x) => x[0]) as Pos3;
const M = ([a, b, c]: Pos3) => a * b * c;
const N = () => new Map<number, number>();
const B = (m = N()) =>
	L.forEach((id) => void m.set(id, m.getOrInsert(id, 0) + 1));
const C = (m = N()) => [B(m)].map(() => [...m.entries()])[0] ?? [];

export default defineAocModule({
	day: 1,
	exp1: 164_978_112,
	exp2: 115_458_408,
	sol1: () => M(E(C().sort((a, b) => b[1] - a[1]))),
	sol2: () => M(E(C().sort((a, b) => a[1] - b[1]))),
});
