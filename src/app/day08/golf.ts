/** biome-ignore-all lint/style/useConst: no need */
/** biome-ignore-all lint/style/noNonNullAssertion: no need */
import { Arr, defineAocModule, readLines } from "@/lib";

type S = string;
type N = number;

let [L, O] = [readLines("day08/input.txt"), 100_000_000_000_000];
let P = ([d, s, e] = D()) => [d!, +s!, +e!] as const;
let D = () => L.map((x) => x.split(": ").at(-1)!);
let C = (s: S, i: N): S => (i <= s.length ? s[i - 1]! : E(s, i));
let R = (o: N) => Math.round(Math.sqrt(2 * o));
let U = (p: N, o: N) => Math.floor((p * (p + 3)) / 2) - o;
let E = (s: S, i: N, o = i - s.length, p = R(o)) => C(s, U(p, o));
let G = (x: N, l: N, d: S) => Arr.range(x, x + l).map((i) => C(d, i));
let F = (x: N, l: N, d: S) => G(x, l, d).join("");
let A = (f = false, [d, s, l] = P(), x = f ? s + O : s) => F(x, l, d);

export default defineAocModule({
	day: 8,
	exp1: "pwdqrbdgkpbqrgkp",
	exp2: "pwrgkbpwdqrggdbp",
	sol1: () => A(),
	sol2: () => A(true),
});
