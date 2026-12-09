import {
	cardinalCoefs,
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
	const [east, south, west, north] = cardinalCoefs.map((c) =>
		Mtr.$at(m, posAdd(pos, c)),
	);

	// Can it be a `|` symbol?
	if (north !== undefined && !"-LJ#".includes(north)) {
		if (south !== undefined && !"-F7#".includes(south)) {
			if (east === undefined || !"-7J".includes(east)) {
				if (west === undefined || !"-FL".includes(west)) {
					possibilities.add("|");
				}
			}
		}
	}

	// Can it be a `-` symbol?
	if (east !== undefined && !"|FL#".includes(east)) {
		if (west !== undefined && !"|J7#".includes(west)) {
			if (north === undefined || !"|7F".includes(north)) {
				if (south === undefined || !"|JL".includes(south)) {
					possibilities.add("-");
				}
			}
		}
	}

	// Can it be a `F` symbol?
	if (north === undefined || !"|F7".includes(north)) {
		if (south !== undefined && !"-#F7".includes(south)) {
			if (west === undefined || !"-FL".includes(west)) {
				if (east !== undefined && !"|FL#".includes(east)) {
					possibilities.add("F");
				}
			}
		}
	}

	// Can it be a `7` symbol?
	if (north === undefined || !"|F7".includes(north)) {
		if (south !== undefined && !"-#F7".includes(south)) {
			if (west !== undefined && !"|7J#".includes(west)) {
				if (east === undefined || !"-7J".includes(east)) {
					possibilities.add("7");
				}
			}
		}
	}

	// Can it be a `L` symbol?
	if (north !== undefined && !"#-LJ".includes(north)) {
		if (south === undefined || !"|LJ".includes(south)) {
			if (west === undefined || !"-FL".includes(west)) {
				if (east !== undefined && !"#|FL".includes(east)) {
					possibilities.add("L");
				}
			}
		}
	}

	// Can it be a `J` symbol?
	if (north !== undefined && !"#-LJ".includes(north)) {
		if (south === undefined || !"|LJ".includes(south)) {
			if (west !== undefined && !"#|7J".includes(west)) {
				if (east === undefined || !"-7J".includes(east)) {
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
			if (v === "." && tryReplacing(m, pos)) noOfReplaced++;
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
