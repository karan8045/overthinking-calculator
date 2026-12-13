import test from "node:test";
import assert from "node:assert/strict";
import { solve } from "../lib/math";
import { scripts, dialogue, special } from "../lib/dialogue";
import { edit } from "../lib/input";
for (const [input, value] of Object.entries({
  "0.1+0.2": "0.3",
  "999999×999999": "999998000001",
  "√−1": "i",
  "√(16)": "4",
  "2+2": "4",
  "3+4*5": "23",
  "(3+4)×5": "35",
  "10%": "0.1",
  "200+10%": "220",
  "3²": "9",
  "3^−2": "0.11111111111111111111111111111111",
  "2π÷π": "2",
  "0×999999": "0",
  "(i)²": "−1",
  "−3×−4": "12",
  "1÷(2−2)": "Undefined",
})) {
  test(input, () => assert.equal(solve(input).value, value));
}
test("invalid expressions", () => {
  for (const input of [
    "",
    "(5",
    "0/0",
    "1÷0",
    "a=2",
    "import(2)",
    "1.2.3",
    "5+",
    "2!",
    "2%3",
    "2".repeat(100),
  ])
    assert.ok(solve(input).error, input);
});
test("dialogue coverage", () => {
  const lines = scripts.flatMap((s) => Object.values(s).flat());
  assert.equal(new Set(lines).size, 324);
  for (const k in special) assert.equal(dialogue(k, 0, 0).final, special[k]);
});
test("key editing", () => {
  assert.equal(edit("2", "π"), "2×π");
  assert.equal(edit("2+2", "×", "4"), "4×");
  assert.equal(edit("1.2", "."), "1.2");
  assert.equal(edit("(5", "( )"), "(5)");
});
test("nested zero division", () => assert.ok(solve("1÷(1÷0)").zero));
test("normal mode needs no script", () =>
  assert.equal(dialogue("6×7", 9, 0).final, "Done."));
