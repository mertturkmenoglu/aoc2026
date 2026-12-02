/** biome-ignore-all lint/style/useConst: no need */
/** biome-ignore-all lint/style/noNonNullAssertion: no need */
import { defineAocModule, readLines } from "@/lib";

type Q = string;
type W = number;

let L = readLines("day02/input.txt")[0]!.split("");
let N = (c: Q, f = false, i = "roygbv".indexOf(c)) => (c === "r" && f ? 6 : i);
let D = (c: W, x: W) => (c < x ? x - c : 6 - c + x);
let Z = ([x, ...A]: W[], d = 0, c = 0): W =>
	x !== undefined ? Z(A, d + D(c, x), x) : d;
let R = (A: Q[]) => Z(A.map((x) => N(x)));

export default defineAocModule({
	day: 2,
	exp1: 3546,
	exp2: 5761,
	sol1: () => R(L),
	sol2: () => R(L.sort((a, b) => N(b, true) - N(a, true))),
});
