// make.fun entry
const fs = require('fs');
const f = fs.readdirSync('/input')[0];
const buf = fs.readFileSync('/input/' + f);
const lines = buf.toString('utf8').split('\n');
lines.pop();
const last = new Map();
for (let i = 0; i < lines.length; i++) last.set(lines[i], i);
const keep = [...last.entries()].sort((a, b) => a[1] - b[1]).map(e => e[0]);
fs.mkdirSync('/output', { recursive: true });
fs.writeFileSync('/output/' + f.slice(0, -3) + '.out', keep.join('\n') + '\n');
