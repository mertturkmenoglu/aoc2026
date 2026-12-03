/** biome-ignore-all lint/style/useConst: no need */
/** biome-ignore-all lint/style/noNonNullAssertion: no need */
import {
	Arr,
	defineAocModule,
	Mtr,
	type Pos,
	type Pos3,
	type Pos4,
	readAsMatrix,
} from "@/lib";

type N = number;
type S = string;

let M = readAsMatrix("day03/input.txt");
let [A, R, L, U, P] = [Math.abs, Arr.range, M.length, Arr.sum, Mtr.forEach];
let E = (p: Pos) => Mtr.$at(M, p);
let S = (a: Pos[]) => new Set(a.map(([x, y]) => `${x},${y}`)).size === 4;
let K = (j: N) => R(j + 1, L);
let Z = (f = false, c = 0) =>
	[P(M, (v, p) => (c = !H([v]) ? c : c + (f ? U(G(p)) : F(p))))].map((_) => c);
let B = ([i, k, j]: Pos3) => H([E([i + k - j, j])!, E([i + k - j, k])!]);
let C = (c = true, v: N) => (c ? 0 : v);
let D = ([i, k, j]: Pos3) => C(E([i, k]) === ".", B([i, k, j]) ? 1 : 0);
let F = ([i, j]: Pos, ks = K(j)) => U(ks.map((k) => D([i, k, j])));
let H = (a: S[]) => a.every((x) => x === "#");
let I = ([i, j, ii, jj]: Pos4, [di, dj] = J([i, j, ii, jj])) =>
	H([E([ii + dj, jj - di])!, E([i + dj, j - di])!]);
let J = ([i, j, ii, jj]: Pos4) => [A(i - ii), A(j - jj)] as Pos;
let O = (t: Pos4, d = J(t)) => S(V(t, d));
let Q = (a: N[]) => a[0]!;
let T = ([i, j]: Pos) =>
	R(i, L).flatMap((ii) => R(j, L).map((jj) => [i, j, ii, jj] as Pos4));
let G = (p: Pos) =>
	T(p).map((t) => C(E([t[2], t[3]]) !== "#", C(!I(t), O(t) ? 1 : 0)));
let V = ([i, j, ii, jj]: Pos4, [di, dj]: Pos) =>
	[
		[i, j],
		[ii, jj],
		[ii + di, jj - di],
		[i + dj, j - di],
	] as Pos[];

export default defineAocModule({
	day: 3,
	exp1: 327,
	exp2: 1242,
	sol1: () => Q(Z()),
	sol2: () => Q(Z(true)),
});
