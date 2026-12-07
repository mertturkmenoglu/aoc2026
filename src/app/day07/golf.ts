/** biome-ignore-all lint/style/noNonNullAssertion: no need */
/** biome-ignore-all lint/style/useConst: no need */
import { defineAocModule, type Pos, posAdd, posMul, readLines } from "@/lib";

type EL = { l: S; pos: Pos };
type BL = { l: S; bet: [S, S] };
type RL = { l: S; rel: { to: S; diff: Pos } };
type L = EL | BL | RL;
type R = RegExpMatchArray;
type RE = RegExp;
type S = string;
type G = Map<string, Pos>;
type LS = Set<string>;
type W<T> = [any, T];

let lines: string[] = readLines("day07/input.txt");
let ree = /^(\w+)\sis\sat\s(\d+),(\d+)$/;
let rer = /^(\w+)\sis\s([-+]\d+),([-+]\d+)\sfrom\s(\w+)$/;
let reb = /^(\w+)\sis\sbetween\s(\w+)\sand\s(\w+)/;
let M = (s: S, re: RE, f: (_: R) => L): L | null =>
	s.match(re) ? f(s.match(re)!) : null;
let P = (s: string): L => (M(s, ree, ef) || M(s, rer, rf) || M(s, reb, bf))!;
let ef = (r: R): L => ({
	l: r[1]!,
	pos: [+r[2]!, +r[3]!],
});
let rf = (r: R): L => ({
	l: r[1]!,
	rel: {
		to: r[4]!,
		diff: [+r[2]!, +r[3]!],
	},
});
let bf = (r: R): L => ({
	l: r[1]!,
	bet: [r[2]!, r[3]!],
});
let ie = (g: G, l: LS, i: EL) => [g.set(i.l, i.pos), l.add(i.l)];
let ir = (g: G, ls: LS, { l, rel: { to, diff } }: RL) =>
	g.has(to) ? [g.set(l, posAdd(g.get(to)!, diff)), ls.add(l)] : [];
let ib = (g: G, ls: LS, { l, bet: [a, b] }: BL) =>
	g.has(a) && g.has(b) ? [g.set(l, ibb(g, a, b)), ls.add(l)] : [];
let ibb = (g: G, a: S, b: S) => posMul(posAdd(g.get(a)!, g.get(b)!), 0.5);
let te = (l: L): l is EL => "pos" in l;
let tr = (l: L): l is RL => "rel" in l;
let w = <T>(a: any, b: T): W<T> => [a, b];
let q = (g: G, l: LS, i: L) =>
	te(i) ? ie(g, l, i) : tr(i) ? ir(g, l, i) : ib(g, l, i);
let TI = (g: G, z: L[], l = new Set<string>()): LS => w(TII(g, l, z), l)[1];
let TII = (g: G, l: LS, z: L[]) => z.map((i) => q(g, l, i));
let F = (g: G, [x, y] = g.get("SHOVEL")!) => `${x},${y}`;
let H = (z: L[], g: G): string =>
	z.length > 0 && !g.has("SHOVEL")! ? J(g, TI(g, z), z) : "";
let J = (g: G, a: LS, z: L[]) => H(K(z, a), g);
let K = (z: L[], a: LS) => z.filter((x) => !a.has(x.l));
let A = (z = lines.map(P), g = new Map<string, Pos>(), _ = H(z, g)) => F(g);

function sol2(): string {
	return "";
}

export default defineAocModule({
	day: 7,
	exp1: "16372,16681",
	exp2: "",
	sol1: A,
	sol2,
});
