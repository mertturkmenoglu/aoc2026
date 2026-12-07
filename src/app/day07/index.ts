import { defineAocModule, type Pos, posAdd, readLines } from "@/lib";

const lines: string[] = readLines("day07/input.txt");

type Loc = {
	label: string;
	typ: "exact" | "between" | "relative";
	pos?: Pos;
	between?: [string, string];
	relative?: {
		to: string;
		diff: Pos;
	};
};

function getNums(s: string): number[] {
	return [...s.matchAll(/-?\+?\d+/g)].map((x) => +x[0]);
}

function parse(line: string): Loc {
	const parts = line.split(" ");
	const label = parts[0]!;

	if (line.includes("is at")) {
		const v = getNums(line);
		return {
			label,
			typ: "exact",
			pos: [v[0]!, v[1]!],
		};
	}

	if (line.includes("from")) {
		const v = getNums(line);
		const last = parts.at(-1)!;

		return {
			label,
			typ: "relative",
			relative: {
				to: last,
				diff: [v[0]!, v[1]!],
			},
		};
	}

	if (line.includes("between")) {
		const fst = parts.at(-3)!;
		const snd = parts.at(-1)!;

		return {
			label,
			typ: "between",
			between: [fst, snd],
		};
	}

	throw new Error("Invalid format");
}

function tryInsert(graph: Map<string, Pos>, instructions: Loc[]): Set<string> {
	const labels = new Set<string>();

	for (const ins of instructions) {
		if (ins.typ === "exact") {
			graph.set(ins.label, ins.pos!);
			labels.add(ins.label);
		}

		if (ins.typ === "relative") {
			const to = ins.relative!.to;

			if (graph.has(to)) {
				const toLoc = graph.get(to)!;
				const pos = posAdd(toLoc, ins.relative!.diff);
				graph.set(ins.label, pos);
				labels.add(ins.label);
			}
		}

		if (ins.typ === "between") {
			const [a, b] = ins.between!;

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
