import {
	Arr,
	defineAocModule,
	type Matrix,
	Mtr,
	type Pos,
	prod,
	readByEmptyLine,
} from "@/lib";
import { bfs } from "@/lib/graph";

const sections = readByEmptyLine("day10/input.txt");
const regions: Matrix<string>[] = sections.map((s) =>
	s.map((l) => l.split("")),
);

function findPath(
	region: Matrix<string>,
	start: Pos,
	endPositions: Pos[],
): Pos[] {
	for (const end of endPositions) {
		const path = bfs(region, start, end);

		if (path.length !== 0) {
			return path;
		}
	}

	return [];
}

function fewestInstructions(region: Matrix<string>): number {
	const starts: Pos[] = [];
	const ends: Pos[] = [];

	Mtr.forEach(region, (v, pos) => {
		if (v === "@") {
			starts.push(pos);
		}

		if (v === "S") {
			ends.push(pos);
		}
	});

	return Arr.sum(starts.map((s) => findPath(region, s, ends).length - 1));
}

function sol1(): number {
	return prod(regions.map((r) => fewestInstructions(r)));
}

function sol2(): number {
	return 0;
}

export default defineAocModule({
	day: 10,
	exp1: 35_693_199_360,
	exp2: 0,
	sol1,
	sol2,
});
