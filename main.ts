// make.fun entry: keep each distinct line at its last occurrence
const fs = require("fs");
const name = fs.readdirSync("/input")[0];
const text = fs.readFileSync("/input/" + name, "utf8");
const lines = text.split("\n");
lines.pop();
const seen = new Set();
const kept = [];
for (let index = lines.length - 1; index >= 0; index--) {
  if (!seen.has(lines[index])) {
    seen.add(lines[index]);
    kept.push(lines[index]);
  }
}
kept.reverse();
fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/" + name.slice(0, -3) + ".out", kept.join("\n") + "\n");
