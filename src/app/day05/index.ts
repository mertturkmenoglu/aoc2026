import { Arr, defineAocModule, readLines } from "@/lib";

const lines: string[] = readLines("day05/input.txt");

type Op = "mul" | "oct" | "rep" | "bksp" | "div" | "apnd";

type Button = {
	operation: Op;
	op1: number;
	op2: number;
};

function getButtons(): Button[] {
	const line = lines[0]!;

	const parts = line.replaceAll("[", "").replaceAll("]", "").split(" ");

	const buttons: Button[] = [];

	for (const part of parts) {
		if (part === "oct") {
			buttons.push({
				operation: "oct",
				op1: 0,
				op2: 0,
			});
			continue;
		}

		if (part === "bksp") {
			buttons.push({
				operation: "bksp",
				op1: 0,
				op2: 0,
			});
			continue;
		}

		if (!Number.isNaN(+part)) {
			buttons.push({
				operation: "apnd",
				op1: +part,
				op2: 0,
			});
			continue;
		}

		if (part[0] === "*") {
			const num = +part.slice(1);
			buttons.push({
				operation: "mul",
				op1: num,
				op2: 0,
			});
			continue;
		}

		if (part[0] === "/") {
			const num = +part.slice(1);
			buttons.push({
				operation: "div",
				op1: num,
				op2: 0,
			});
			continue;
		}

		const [a, b] = part.split("->");
		// -> operation
		buttons.push({
			operation: "rep",
			op1: +a!,
			op2: +b!,
		});
	}

	return buttons;
}

function apply(state: number, button: Button): number {
	if (button.operation === "apnd") {
		if (state === 0) {
			return button.op1;
		} else {
			return +`${state}${button.op1}`;
		}
	}

	if (button.operation === "mul") {
		return state * button.op1;
	}

	if (button.operation === "div") {
		return Math.floor(state / button.op1);
	}

	if (button.operation === "rep") {
		return +state.toString().replaceAll(`${button.op1}`, `${button.op2}`);
	}

	if (button.operation === "oct") {
		return +state.toString(8);
	}

	if (button.operation === "bksp") {
		if (state.toString().length === 1) {
			return 0;
		}

		return +state.toString().slice(0, -1);
	}

	throw new Error("Invalid operation");
}

function sol1(): number {
	const buttons = getButtons();
	const queue: { val: number; press: number }[] = [{ val: 0, press: 0 }];
	const seen = new Set<number>();

	while (queue.length > 0) {
		const q = queue.shift()!;

		if (q.press === 3) {
			continue;
		}

		seen.add(q.val);

		for (const button of buttons) {
			const newVal = apply(q.val, button);
			seen.add(newVal);
			queue.push({ press: q.press + 1, val: newVal });
		}
	}

	return Arr.sum([...seen.values()]);
}

function sol2(): number {
	const buttons = getButtons();
	const queue: { val: number; press: number }[] = [{ val: 0, press: 0 }];
	const seen = new Set<number>();
	const closed: { val: number; press: number }[] = [];

	while (queue.length > 0) {
		const q = queue.shift()!;
		closed.push(q);

		seen.add(q.val);

		for (const button of buttons) {
			const newVal = apply(q.val, button);

			if (newVal.toString().length > 4) {
				continue;
			}

			seen.add(newVal);

			if (queue.some((x) => x.val === newVal)) {
				continue;
			}

			if (closed.some((x) => x.val === newVal)) {
				continue;
			}

			queue.push({ press: q.press + 1, val: newVal });
		}
	}

	return Arr.sum([...seen.values()]);
}

export default defineAocModule({
	day: 5,
	exp1: 24_710,
	exp2: 41_211_994,
	sol1,
	sol2,
});
