import { defineAocModule, readLines } from "@/lib";

const lines: string[] = readLines("day06/input.txt");

function parse(line: string): [number, number[]] {
	const [fst, other] = line.split("-");
	return [+fst!, other!.split(",").map((x) => +x)];
}

function findGraphCenter(graph: Map<number, number[]>): number {
	// Undirected and not all nodes have entry in the graph Map
	// Fix that
	const all = new Set<number>();

	for (const [node, neighbors] of graph) {
		all.add(node);
		neighbors.forEach((n) => void all.add(n));
	}

	const adjacency = new Map<number, Set<number>>();

	for (const node of all) {
		adjacency.set(node, new Set());
	}

	for (const [node, neighbors] of graph) {
		for (const neighbor of neighbors) {
			adjacency.get(node)!.add(neighbor);
			adjacency.get(neighbor)!.add(node);
		}
	}

	// Eccentricity
	let minEcc = Infinity;
	let center = -1;

	for (const node of all) {
		const distances = new Map<number, number>();
		const queue = [node];

		distances.set(node, 0);

		let max = 0;

		for (let i = 0; i < queue.length; i++) {
			const curr = queue[i]!;
			const dist = distances.get(curr)!;

			max = Math.max(max, dist);

			for (const n of adjacency.get(curr)!) {
				if (!distances.has(n)) {
					distances.set(n, dist + 1);
					queue.push(n);
				}
			}
		}

		if (distances.size !== all.size) {
			return -1;
		}

		if (max < minEcc) {
			minEcc = max;
			center = node;
		} else if (max === minEcc) {
			center = node;
		}
	}

	return center;
}

function sol1(): number {
	const nodes = lines.map((x) => parse(x));
	const graph = new Map<number, number[]>(nodes);

	return findGraphCenter(graph);
}

function sol2(): number {
	return 0;
}

export default defineAocModule({
	day: 6,
	exp1: 1352,
	exp2: 0,
	sol1,
	sol2,
});
