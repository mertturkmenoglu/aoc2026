/** biome-ignore-all lint/style/useConst: no need */
/** biome-ignore-all lint/suspicious/noExplicitAny: no need */
/** biome-ignore-all lint/style/noNonNullAssertion: no need */
/** biome-ignore-all lint/complexity/noUselessEscapeInRegex: no need */
import { Arr, defineAocModule, nums, type Pos, readLines as RL } from "@/lib";

type N = number;
type W = Pos[];
type Z = string;

let L = RL("day05/input.txt")[0]!.replace(/[\[\]]/g, "");
let c = (n: N, _: N[]) => +n.toString(8);
let k = (n: N, _: N[]) => (D(n) === 1 ? 0 : +`${n}`.slice(0, -1));
let u = (n: N, [x]: N[]) => n * x!;
let i = (n: N, [x]: N[]) => Math.floor(n / x!);
let e = (n: N, [x, y]: N[]) => +`${n}`.replaceAll(`${x}`, `${y}`);
let t = (n: N, [x]: N[]) => (n === 0 ? x! : +`${n}${x!}`);
let C = Arr.zip(["oct", "bksp", "*", "/", "->"], [c, k, u, i, e]);
let Q = (b: Z) => C.find(([s]) => b.includes(s));
let A = (n: N, b: Z, nz = nums(b), f = Q(b)) => (f ? f[1](n, nz) : t(n, nz));
let [H, B] = [(a: Pos[], v: N) => a.some((x) => x[0] === v), L.split(" ")];
let [D, S] = [(n: N) => `${n}`.length, new Set<number>()];
let E = (q: Pos) => B.map((b) => A(q[0], b));
let F = (v: N, Q: W, C: W) => D(v) <= 4 && !(H(Q, v) || H(C, v));
let Y = (y: N[], Q: W, q: Pos) => [O(y), P(y, Q, q)];
let O = (y: N[]) => S.union(new Set(y));
let P = (y: N[], Q: W, q: Pos) => Q.push(...y.map((v) => [v, q[1] + 1] as Pos));
let G = (q: Pos, Q: W, C: W) => E(q).filter((v) => F(v, Q, C));
let I = (Q: W, C: W) =>
	[Q.shift()!].map((q) => [q, [C.push(q), S.add(q[0])]] as [Pos, any])[0]![0];
let R = (f = false, Q = [[0, 0]] as W, C = [] as W): number =>
	Q.length === 0 ? T() : M(f, Q, C);
let T = () => Arr.sum([...S.values()]);
let M = (f = false, Q: W, C: W, q = I(Q, C)) =>
	!f && q[1] === 3 ? R(f, Q, C) : J(f, Q, C, q);
let J = (f = false, Q: W, C: W, q: Pos, _ = Y(G(q, Q, C), Q, q)) => R(f, Q, C);

export default defineAocModule({
	day: 5,
	exp1: 24_710,
	exp2: 41_211_994,
	sol1: () => R(),
	sol2: () => R(true),
});
