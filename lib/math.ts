import { create, all } from "mathjs";
const math = create(all, { number: "BigNumber", precision: 48 });
export type Answer = { value: string; error?: string; zero?: boolean };
const failure = (error: string, zero = false): Answer => ({
  value: "Undefined",
  error,
  zero,
});
export function normalize(raw: string) {
  return raw
    .replace(/\s/g, "")
    .replace(/pi/gi, "π")
    .replace(/sqrt/gi, "√")
    .replace(/\*/g, "×")
    .replace(/\//g, "÷")
    .replace(/-/g, "−");
}
export function solve(raw: string): Answer {
  const input = normalize(raw);
  if (
    !input ||
    input.length > 96 ||
    !/^[0-9.eπi+−×÷()√²^%]+$/.test(input) ||
    (input.match(/%/g) || []).length > 5 ||
    (input.match(/[²^]/g) || []).length > 6
  )
    return failure("Try a shorter expression using the keypad.");
  if (/\.\d*\.|%[\d.]|\d+e[+−]?\d{5}|[+×÷^]{2}/.test(input))
    return failure("Check the decimal points and operators.");
  try {
    const code = input
      .replaceAll("−", "-")
      .replaceAll("÷", "/")
      .replaceAll("×", "*")
      .replaceAll("²", "^2")
      .replace(/√(-?(?:π|i|(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?))/g, "sqrt($1)")
      .replaceAll("√(", "sqrt(")
      .replaceAll("π", " pi ");
    const tree = math.parse(code);
    let count = 0;
    tree.traverse((n) => {
      if (++count > 256) throw Error();
      if (math.isConstantNode(n) || math.isParenthesisNode(n)) return;
      if (math.isSymbolNode(n) && ["pi", "i", "sqrt"].includes(n.name)) return;
      if (
        math.isOperatorNode(n) &&
        [
          "unaryPlus",
          "unaryMinus",
          "add",
          "subtract",
          "multiply",
          "divide",
          "pow",
        ].includes(n.fn)
      )
        return;
      if (math.isFunctionNode(n) && n.fn.name === "sqrt" && n.args.length === 1)
        return;
      throw Error();
    });
    let dividedByZero = false;
    tree.traverse((n) => {
      if (
        math.isOperatorNode(n) &&
        n.fn === "divide" &&
        math.isZero(n.args[1].evaluate())
      )
        dividedByZero = true;
    });
    if (dividedByZero)
      return failure("Division by zero. The universe declined.", true);
    const result = tree.evaluate();
    if (
      !math.isBigNumber(result) &&
      !math.isComplex(result) &&
      typeof result !== "number"
    )
      throw Error();
    const value = math
      .format(result, {
        precision: math.isComplex(result) ? 14 : 32,
        lowerExp: -10,
        upperExp: 33,
      })
      .replaceAll("-", "−")
      .replaceAll(" ", "");
    if (/NaN|Infinity/.test(value)) {
      const zero = input.includes("÷");
      return failure(
        zero
          ? "Division by zero. The universe declined."
          : "That result is undefined or out of range.",
        zero,
      );
    }
    return { value };
  } catch {
    return failure("Something’s missing. Check the signs and brackets.");
  }
}
