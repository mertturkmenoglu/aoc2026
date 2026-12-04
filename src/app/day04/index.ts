import { defineAocModule, readLines } from "@/lib";

const lines: string[] = readLines("day04/input.txt");
// My initial solution for part 1
// but it didn't work for part 2
//
//
//
// const glob = new Map<string, number>();

// function computeRepeat(barcode: string): number {
// 	for (let i = 1; i < barcode.length; i++) {
// 		const sub = barcode.slice(0, i);
// 		const rep = Math.floor(barcode.length / i) + 1;
// 		const str = sub.repeat(rep).slice(0, barcode.length);
// 		if (str === barcode) return i;
// 	}

// 	return barcode.length;
// }

// function replaceAt(s: string, i: number, ch: string) {
// 	return s.substring(0, i) + ch + s.substring(i + ch.length);
// }

// function base(barcode: string): number {
// 	if (glob.has(barcode)) return glob.get(barcode) ?? 0;

// 	const chars = barcode.split("");
// 	const nowc = Arr.count(chars, "?");

// 	if (nowc === barcode.length || nowc === barcode.length - 1) {
// 		glob.set(barcode, 1);
// 		return 1;
// 	}

// 	if (nowc === 0) {
// 		const v = computeRepeat(barcode);
// 		glob.set(barcode, v);
// 		return v;
// 	}

// 	return -1;
// }

// function minInsMine(barcode: string): number {
// 	const v = base(barcode);

// 	if (v !== -1) return v;

// 	const queue: string[] = [barcode];
// 	let min = Number.POSITIVE_INFINITY;

// 	while (queue.length > 0) {
// 		const q = queue.pop()!;

// 		const vv = base(q);

// 		if (vv !== -1) {
// 			min = Math.min(min, vv);
// 			glob.set(q, vv);
// 			continue;
// 		}

// 		const i = q.indexOf("?");

// 		const xr = replaceAt(q, i, "r");
// 		const xo = replaceAt(q, i, "o");
// 		const xy = replaceAt(q, i, "y");
// 		const xg = replaceAt(q, i, "g");
// 		const xb = replaceAt(q, i, "b");
// 		const xv = replaceAt(q, i, "v");

// 		queue.push(xr);
// 		queue.push(xo);
// 		queue.push(xy);
// 		queue.push(xg);
// 		queue.push(xb);
// 		queue.push(xv);
// 	}

// 	glob.set(barcode, min);

// 	return min;
// }

function minIns(s: string): number {
	const l = s.length;

	for (let i = 1; i <= l; i++) {
		let flag = true;

		for (let j = 0; j < i; j++) {
			const chars = new Set(
				s
					.slice(j)
					.split("")
					.filter((_, k) => k % i === 0 && s[j + k] !== "?"),
			);

			flag = chars.size <= 1;

			if (!flag) {
				break;
			}
		}

		if (flag) {
			return i;
		}
	}

	return l;
}

function sol1(): number {
	let count = 0;

	for (const line of lines) {
		const ins = minIns(line);
		count += ins;
	}

	return count;
}

function sol2(): number {
	const single = lines.join("");
	const v = minIns(single);

	return v;
}

export default defineAocModule({
	day: 4,
	exp1: 8135,
	exp2: 1782,
	sol1,
	sol2,
});
