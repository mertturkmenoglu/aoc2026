import { defineAocModule, Mtr, readLines } from "@/lib";

const M = readLines("day03/input.txt").map((line) => line.split(""));

function sol1(): number {
	let count = 0;

	Mtr.forEach(M, (v, [i, j]) => {
		if (v === ".") return;

		for (let k = j + 1; k < M.length; k++) {
			if (Mtr.at(M, [i, k]) === ".") continue;

			const diff = k - j;
			const sw = Mtr.$at(M, [i + diff, j]);
			const se = Mtr.$at(M, [i + diff, k]);

			if (sw === "#" && se === "#") {
				count++;
			}
		}
	});

	return count;
}

function sol2(): number {
	let count = 0;

	Mtr.forEach(M, (v, [i, j]) => {
		if (v === ".") return;

		for (let ii = i; ii < M.length; ii++) {
			for (let jj = j; jj < M.length; jj++) {
				if (Mtr.$at(M, [ii, jj]) !== "#") continue;

				const di = Math.abs(i - ii);
				const dj = Math.abs(j - jj);

				const se = Mtr.$at(M, [ii + dj, jj - di]);
				const sw = Mtr.$at(M, [i + dj, j - di]);

				if (sw === "#" && se === "#") {
					const p1 = `(${i},${j})`;
					const p2 = `(${ii},${jj})`;
					const p3 = `(${ii + di},${jj - di})`;
					const p4 = `(${i + dj},${j - di})`;
					const s = new Set<string>([p1, p2, p3, p4]);
					if (s.size === 4) {
						count++;
					}
				}
			}
		}
	});

	return count;
}

export default defineAocModule({
	day: 3,
	exp1: 327,
	exp2: 1242,
	sol1,
	sol2,
});
