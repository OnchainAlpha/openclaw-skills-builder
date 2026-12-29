function calculate(name, description, instructions) {
  const slug = name.trim();
  const summary = description.trim().replace(/\s+/g, " ");
  const body = instructions.trim();
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || slug.length > 64)
    return { error: "Use lowercase letters, numbers and single hyphens, up to 64 characters." };
  if (!summary || !body) return { error: "Add both a description and instructions." };
  const markdown = [
    "---",
    "name: " + JSON.stringify(slug),
    "description: " + JSON.stringify(summary),
    "---",
    "",
    body,
    "",
  ].join("\n");
  return { path: "skills/" + slug + "/SKILL.md", markdown };
}
if (typeof module !== "undefined") module.exports = { calculate };
