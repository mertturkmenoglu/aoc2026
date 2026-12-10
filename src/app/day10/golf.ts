/** biome-ignore-all lint/style/useConst: no need */
import {
    Arr,
    readByEmptyLine as B,
    defineAocModule,
    type Matrix,
    Mtr,
    type Pos
} from "@/lib";
import { bfs } from "@/lib/graph";

type M = Matrix<string>;

let R = B("day10/input.txt").map((s) => s.map((l) => l.split("")));
let F = (r: M, s: Pos, ep: Pos[]) =>
	ep.map((e) => bfs(r, s, e)).find((p) => p.length !== 0) ?? [];
let X = (r: M) => [SS(r), EE(r)] as const;
let SS = (r: M) => Mtr.findAll(r, (v) => v === "@");
let EE = (r: M) => Mtr.findAll(r, (v) => v === "S");
let I = (r: M, [s, e] = X(r)) => Arr.sum(s.map((x) => F(r, x, e).length - 1));

export default defineAocModule({
	day: 10,
	exp1: 35_693_199_360,
	exp2: 0,
	sol1: () => Arr.prod(R.map((r) => I(r))),
	sol2: () => 0,
});
