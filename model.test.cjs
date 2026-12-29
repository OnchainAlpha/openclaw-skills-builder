const { test } = require("node:test");
const assert = require("node:assert/strict");
const { calculate } = require("./model.js");
test("README example", () =>
  assert.equal(
    calculate("notes", "Summarize notes", "Read the draft.").path,
    "skills/notes/SKILL.md",
  ));
test("reject path segments", () => assert.ok(calculate("../notes", "test", "test").error));
test("collapse header newlines and preserve body", () => {
  const d = calculate("brief", "A: one\n---", "First\nSecond");
  assert.ok(d.markdown.includes('"A: one ---"'));
  assert.ok(d.markdown.endsWith("First\nSecond\n"));
});
test("require instructions", () => assert.ok(calculate("brief", "test", "  ").error));
