import {
	defineAocModule,
	type Matrix,
	Mtr,
	type Pos,
	posAdd,
	readAsMatrix,
} from "@/lib";

const m = readAsMatrix("day09/input.txt");

function tryReplacing(m: Matrix<string>, pos: Pos): boolean {
	const possibilities = new Set<string>();

	const north = Mtr.$at(m, posAdd(pos, [-1, 0]));
	const east = Mtr.$at(m, posAdd(pos, [0, 1]));
	const south = Mtr.$at(m, posAdd(pos, [1, 0]));
	const west = Mtr.$at(m, posAdd(pos, [0, -1]));

	// Is corner?
	if (north === undefined && west === undefined) {
		// North west corner
		Mtr.set(m, pos, "F");
		return true;
	}

	if (north === undefined && east === undefined) {
		// North east corner
		Mtr.set(m, pos, "7");
		return true;
	}

	if (south === undefined && west === undefined) {
		// South west corner
		Mtr.set(m, pos, "L");
		return true;
	}

	if (south === undefined && east === undefined) {
		// South east corner
		Mtr.set(m, pos, "J");
		return true;
	}

	// Can it be a `|` symbol?
	if (
		north !== undefined &&
		north !== "-" &&
		north !== "L" &&
		north !== "J" &&
		north !== "#"
	) {
		if (
			south !== undefined &&
			south !== "-" &&
			south !== "F" &&
			south !== "7" &&
			south !== "#"
		) {
			if (!["-", "7", "J"].some((x) => x === east)) {
				if (!["-", "F", "L"].some((x) => x === west)) {
					possibilities.add("|");
				}
			}
		}
	}

	// Can it be a `-` symbol?
	if (
		east !== undefined &&
		east !== "|" &&
		east !== "F" &&
		east !== "L" &&
		east !== "#"
	) {
		if (
			west !== undefined &&
			west !== "|" &&
			west !== "J" &&
			west !== "7" &&
			west !== "#"
		) {
			if (!["|", "7", "F"].some((x) => x === north)) {
				if (!["|", "J", "L"].some((x) => x === south)) {
					possibilities.add("-");
				}
			}
		}
	}

	// Can it be a `F` symbol?
	if (north !== "|" && north !== "F" && north !== "7") {
		if (
			south !== "-" &&
			south !== "#" &&
			south !== "F" &&
			south !== "7" &&
			south !== undefined
		) {
			if (west !== "-" && west !== "F" && west !== "L") {
				if (
					east !== "|" &&
					east !== "F" &&
					east !== "L" &&
					east !== "#" &&
					east !== undefined
				) {
					possibilities.add("F");
				}
			}
		}
	}

	// Can it be a `7` symbol?
	if (north !== "|" && north !== "F" && north !== "7") {
		if (
			south !== "-" &&
			south !== "#" &&
			south !== "F" &&
			south !== "7" &&
			south !== undefined
		) {
			if (
				west !== "|" &&
				west !== "7" &&
				west !== "J" &&
				west !== "#" &&
				west !== undefined
			) {
				if (east !== "-" && east !== "7" && east !== "J") {
					possibilities.add("7");
				}
			}
		}
	}

	// Can it be a `L` symbol?
	if (
		north !== "#" &&
		north !== "-" &&
		north !== "L" &&
		north !== "J" &&
		north !== undefined
	) {
		if (south !== "|" && south !== "L" && south !== "J") {
			if (west !== "-" && west !== "F" && west !== "L") {
				if (
					east !== "#" &&
					east !== "|" &&
					east !== "F" &&
					east !== "L" &&
					east !== undefined
				) {
					possibilities.add("L");
				}
			}
		}
	}

	// Can it be a `J` symbol?
	if (
		north !== "#" &&
		north !== "-" &&
		north !== "L" &&
		north !== "J" &&
		north !== undefined
	) {
		if (south !== "|" && south !== "L" && south !== "J") {
			if (
				west !== "#" &&
				west !== "|" &&
				west !== "7" &&
				west !== "J" &&
				west !== undefined
			) {
				if (east !== "-" && east !== "7" && east !== "J") {
					possibilities.add("J");
				}
			}
		}
	}

	if (possibilities.size === 1) {
		Mtr.set(m, pos, [...possibilities.values()].at(0)!);
		return true;
	}

	return false;
}

function calculateCost(v: string, pos: Pos): number {
	// base costs
	const map = new Map<string, number>([
		["|", 2],
		["-", 3],
		["F", 5],
		["7", 7],
		["L", 11],
		["J", 13],
	]);

	const base = map.get(v) ?? 0;
	const positionFactor = 1 + pos[1] * 1000 + pos[0] * 1;
	return base * positionFactor;
}

function sol1(): number {
	while (true) {
		let noOfReplaced = 0;

		Mtr.forEach(m, (v, pos) => {
			if (v === ".") {
				const replaced = tryReplacing(m, pos);

				if (replaced) {
					noOfReplaced++;
				}
			}
		});

		if (noOfReplaced === 0) {
			break;
		}
	}

	let cost = 0;

	Mtr.forEach(m, (v, pos) => {
		cost += calculateCost(v, pos);
	});

	return cost;
}

function sol2(): number {
	return 0;
}

export default defineAocModule({
	day: 9,
	exp1: 8_026_956_382,
	exp2: 0,
	sol1,
	sol2,
});
