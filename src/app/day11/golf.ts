/** biome-ignore-all lint/style/useConst: no need */
/** biome-ignore-all lint/style/noNonNullAssertion: no need */
import {
	numsAsBigInt as A,
	BI,
	defineAocModule,
	Range,
	readLines,
} from "@/lib";

type B = [bigint, bigint];
type S = string;
type X = ReturnType<typeof P>;
type Y = (c: X[2], a: B[], x: B, z: B, y: bigint) => void;

let [I, G] = [(s: S, x: S) => s.includes(x), Range.mergeBigint];
let C = (l: S) => (I(l, "if") ? (I(l, "<") ? "<" : ">") : "-");
let P = (l: S, [a, b] = A(l)) => [I(l, "+"), a!, C(l), b!] as const;
let L = readLines("day11/input.txt").map((l) => P(l));
let F = (a: bigint, [f, x, p, y]: X) =>
	(p === "<" && !(a < y!)) || (p === ">" && !(a > y!)) ? a : f ? a + x : x - a;
let Z = (r: B[]) => r.reduce((a, [l, h]) => a + h - l + 1n, 0n);
let W = (f = false, [l, h]: B, x: bigint): B =>
	f ? [l - x, h - x] : [x - h, x - l];
let Q: Y = (c, arr, ab: B, lh: B, y: bigint) => M[c](c, arr, ab, lh, y);
let Q1: Y = (_, arr, ab) => arr.push(ab);
let Q2: Y = (_, arr, [a, b], [l, h], y) =>
	arr.push([a, BI.min(b, y! - 1n)], [BI.max(l, y!), h]);
let Q3: Y = (_, arr, [a, b], [l, h], y) =>
	arr.push([BI.max(a, y! + 1n), b], [l, BI.min(h, y!)]);
let M = { "-": Q1, "<": Q2, ">": Q3 } as Record<X[2], Y>;
let E = (rg: B[], [f, x, c, y]: X, arr = [] as B[]) =>
	[rg.forEach((r) => void Q(c, arr, W(f, r, x), r, y))].map((_) => arr)[0]!;
let H = () =>
	L.toReversed().reduce((r, t) => G(E(r, t)), [[2026n, 2026n]] as B[]);

export default defineAocModule({
	day: 11,
	exp1: 223195049n,
	exp2: 193748001368218n,
	sol1: () => L.reduce((acc, x) => F(acc, x), 2026n),
	sol2: () => Z(H()),
});
