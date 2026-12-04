/** biome-ignore-all lint/style/useConst: no need */
import { Arr, defineAocModule, type Pos3, readLines } from "@/lib";

type S = string;
type N = number;

let [L, R] = [readLines("day04/input.txt"), Arr.range];
let A = (s: S, i: N, j: N) => B(s, j).filter((_, k) => F(s, [i, j, k]));
let B = (s: S, j: N) => s.slice(j).split("");
let C = (s: S, l = s.length, x = E(s, l)) => (x !== -1 ? x + 1 : l);
let D = (s: S, i: N) => R(0, i).every((j) => new Set(A(s, i, j)).size <= 1);
let E = (s: S, l: N) => R(1, l + 1).findIndex((i) => D(s, i));
let F = (s: S, [i, j, k]: Pos3) => k % i === 0 && s[j + k] !== "?";

export default defineAocModule({
	day: 4,
	exp1: 8135,
	exp2: 1782,
	sol1: () => Arr.sum(L.map((l) => C(l))),
	sol2: () => C(L.join("")),
});
