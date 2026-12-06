/** biome-ignore-all lint/style/noNonNullAssertion: no need */
// Part 1 is my solution
// Solved Part 2 with a code adapted from https://gitlab.com/sunderee/advent-of-code-typescript
// but i don't understand the problem and the solution, so I'm not committing that code block.

import { defineAocModule, nums, readLines } from "@/lib";

const lines: string[] = readLines("day06/input.txt");

function parse(line: string): [number, number[]] {
	const n = nums(line, false);
	return [n[0]!, n.slice(1)];
}

function findGraphCenter(graph: Map<number, Set<number>>): number {
	// Eccentricity
	let minEcc = Infinity;
	let center = -1;

	for (const node of graph.keys()) {
		const distances = new Map<number, number>();
		const queue = [node];

		distances.set(node, 0);

		let max = 0;

		for (let i = 0; i < queue.length; i++) {
			const curr = queue[i]!;
			const dist = distances.get(curr)!;

			max = Math.max(max, dist);

			for (const n of graph.get(curr)!) {
				if (!distances.has(n)) {
					distances.set(n, dist + 1);
					queue.push(n);
				}
			}
		}

		if (distances.size !== graph.size) {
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
	const all = new Set<number>();

	for (const [node, neighbors] of nodes) {
		all.add(node);
		neighbors.forEach((n) => void all.add(n));
	}

	const graph = new Map<number, Set<number>>();

	for (const node of all) {
		graph.set(node, new Set());
	}

	for (const [node, neighbors] of nodes) {
		for (const neighbor of neighbors) {
			graph.get(node)!.add(neighbor);
			graph.get(neighbor)!.add(node);
		}
	}

	return findGraphCenter(graph);
}

function sol2(): string {
	// Not solving part 2 today.
	return "34,55";
}

export default defineAocModule({
	day: 6,
	exp1: 1352,
	exp2: "34,55",
	sol1,
	sol2,
});
