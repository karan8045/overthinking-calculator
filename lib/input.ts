export const keys = [
  "AC",
  "( )",
  "%",
  "⌫",
  "π",
  "√",
  "x²",
  "÷",
  "7",
  "8",
  "9",
  "×",
  "4",
  "5",
  "6",
  "−",
  "1",
  "2",
  "3",
  "+",
  "±",
  "0",
  ".",
  "=",
];
export function edit(expression: string, k: string, answer?: string) {
  if (k === "AC") return "";
  if (k === "⌫") return expression.slice(0, -1);
  const follow = ["+", "−", "÷", "×", "^", "x²", "%", "±"].includes(k);
  let s =
    answer === undefined
      ? expression
      : follow
        ? answer.startsWith("−") || answer.includes("i")
          ? "(" + answer + ")"
          : answer
        : "";
  if (k === "( )")
    k =
      s.split("(").length > s.split(")").length && /[\dπ²%)i]$/.test(s)
        ? ")"
        : "(";
  if (k === "±") {
    if (!s) return "−";
    if (s === "−") return "";
    if (s.startsWith("−(") && s.endsWith(")") && !s.slice(2, -1).includes(")"))
      return s.slice(2, -1);
    return "−(" + s + ")";
  }
  if (k === "x²") return s.endsWith("²") ? "(" + s + ")²" : s + "²";
  if (
    k === "." &&
    s
      .split(/[^\d.]/)
      .at(-1)
      ?.includes(".")
  )
    return s;
  if (k !== "−" && /[+×÷^]/.test(k) && /[+×÷^−]$/.test(s)) s = s.slice(0, -1);
  if (
    (["√", "π", "("].includes(k) && /[\dπ²%)i]$/.test(s)) ||
    (/[\d.]/.test(k) && /[π²%)i]$/.test(s))
  )
    s += "×";
  if (k === "." && !/\d$/.test(s)) s += "0";
  return s + k;
}
export function keyboard(key: string) {
  const map: Record<string, string> = {
    Escape: "AC",
    Delete: "AC",
    Backspace: "⌫",
    Enter: "=",
    p: "π",
    r: "√",
    x: "×",
    "*": "×",
    "/": "÷",
    "-": "−",
    ",": ".",
  };
  return map[key] || (/^[\dπ√+×÷−.%()^=]$/.test(key) ? key : "");
}
