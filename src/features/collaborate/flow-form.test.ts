import assert from "node:assert/strict";
import { test } from "node:test";
import {
  flowFromParam,
  initialState,
  reduce,
  selectOptions,
  validityMessage,
} from "./flow-form.ts";

test("flowFromParam opens flow 1, 2 or 3 by its number", () => {
  assert.equal(flowFromParam("1", 3), 0);
  assert.equal(flowFromParam("2", 3), 1);
  assert.equal(flowFromParam("3", 3), 2);
});

test("flowFromParam ignores anything else", () => {
  for (const bad of [undefined, "", "0", "4", "01", "-1", "1.5", "1 ", "abc"])
    assert.equal(flowFromParam(bad, 3), null, String(bad));
  assert.equal(flowFromParam(["1", "2"], 3), null);
  assert.equal(flowFromParam("__proto__", 3), null);
});

test("a new form starts on step 0 with no answers", () => {
  assert.deepEqual(initialState(), { step: 0, answers: {}, done: false });
});

test("answers are kept when moving next and back", () => {
  let s = initialState();
  s = reduce(s, { type: "answer", name: "email", value: "a@b.vn" }, 3);
  s = reduce(s, { type: "next" }, 3);
  s = reduce(s, { type: "answer", name: "ten", value: "X" }, 3);
  s = reduce(s, { type: "back" }, 3);
  assert.equal(s.step, 0);
  assert.deepEqual(s.answers, { email: "a@b.vn", ten: "X" });
});

test("next stops at the last step, back stops at the first", () => {
  let s = initialState();
  s = reduce(s, { type: "back" }, 2);
  assert.equal(s.step, 0);
  s = reduce(
    reduce(reduce(s, { type: "next" }, 2), { type: "next" }, 2),
    { type: "next" },
    2,
  );
  assert.equal(s.step, 1);
});

test("submit ends at the confirmation and keeps the answers", () => {
  let s = reduce(initialState(), { type: "answer", name: "a", value: "1" }, 1);
  s = reduce(s, { type: "submit" }, 1);
  assert.equal(s.done, true);
  assert.deepEqual(s.answers, { a: "1" });
});

test("selectOptions lists the five field names for options: fields", () => {
  const names = ["A", "B"];
  assert.deepEqual(selectOptions("fields", names), ["A", "B"]);
  assert.deepEqual(selectOptions(["Trong nhà", "Ngoài trời"], names), [
    "Trong nhà",
    "Ngoài trời",
  ]);
  assert.deepEqual(selectOptions(undefined, names), []);
});

const errors = { required: "R", email: "E", tooLong: "L" };
const ok = { valueMissing: false, typeMismatch: false, tooLong: false };

test("validityMessage is empty for a valid field", () => {
  assert.equal(validityMessage(ok, errors), "");
});

test("validityMessage names the first problem in Vietnamese", () => {
  assert.equal(validityMessage({ ...ok, valueMissing: true }, errors), "R");
  assert.equal(validityMessage({ ...ok, typeMismatch: true }, errors), "E");
  assert.equal(validityMessage({ ...ok, tooLong: true }, errors), "L");
  assert.equal(
    validityMessage({ ...ok, valueMissing: true, typeMismatch: true }, errors),
    "R",
  );
});
