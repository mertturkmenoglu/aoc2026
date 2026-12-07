import { defineAocModule, type Pos, posAdd, readLines } from "@/lib";

const lines: string[] = readLines("day07/input.txt");

const reExact = /^(\w+)\sis\sat\s(\d+),(\d+)$/;
const reRelative = /^(\w+)\sis\s([-+]\d+),([-+]\d+)\sfrom\s(\w+)$/;
const reBetween = /^(\w+)\sis\sbetween\s(\w+)\sand\s(\w+)/;

type Loc = {
	label: string;
} & (
	| { typ: "exact"; pos: Pos }
	| { typ: "between"; between: [string, string] }
	| { typ: "relative"; relative: { to: string; diff: Pos } }
);

function parse(line: string): Loc {
	const exact = line.match(reExact);
	const relative = line.match(reRelative);
	const between = line.match(reBetween);

	const match = exact || relative || between;

	if (match === null) throw new Error("Invalid format");

	if (exact !== null) {
		return {
			label: match[1]!,
			typ: "exact",
			pos: [+match[2]!, +match[3]!],
		};
	}

	if (relative !== null) {
		return {
			label: match[1]!,
			typ: "relative",
			relative: {
				to: match[4]!,
				diff: [+match[2]!, +match[3]!],
			},
		};
	}

	if (between !== null) {
		return {
			label: match[1]!,
			typ: "between",
			between: [match[2]!, match[3]!],
		};
	}

	throw new Error("Invalid format");
}

function tryInsert(graph: Map<string, Pos>, instructions: Loc[]): Set<string> {
	const labels = new Set<string>();

	for (const ins of instructions) {
		if (ins.typ === "exact") {
			graph.set(ins.label, ins.pos);
			labels.add(ins.label);
		}

		if (ins.typ === "relative") {
			const to = ins.relative.to;

			if (graph.has(to)) {
				const toLoc = graph.get(to)!;
				const pos = posAdd(toLoc, ins.relative.diff);
				graph.set(ins.label, pos);
				labels.add(ins.label);
			}
		}

		if (ins.typ === "between") {
			const [a, b] = ins.between;

			if (graph.has(a) && graph.has(b)) {
				const [ax, ay] = graph.get(a)!;
				const [bx, by] = graph.get(b)!;

				const x = Math.floor((ax + bx) / 2);
				const y = Math.floor((ay + by) / 2);

				graph.set(ins.label, [x, y]);
				labels.add(ins.label);
			}
		}
	}

	return labels;
}

function sol1(): string {
	let instructions = lines.map(parse);
	const graph = new Map<string, Pos>();

	while (instructions.length > 0) {
		const labels = tryInsert(graph, instructions);
		instructions = instructions.filter((x) => !labels.has(x.label));

		if (graph.has("SHOVEL")) {
			break;
		}
	}

	const [x, y] = graph.get("SHOVEL")!;

	return `${x},${y}`;
}

function sol2(): string {
	return "";
}

export default defineAocModule({
	day: 7,
	exp1: "16372,16681",
	exp2: "",
	sol1,
	sol2,
});
