const fs = require('fs');
const path = require('path');
const filePath = path.join(__dirname, 'data.txt');
// const filePath = path.join(__dirname, 'testData.txt');
const data = fs.readFileSync(filePath, 'utf8');
const lines = data.split(/\r?\n/);

const rows = lines.map(line => {
  const xCoords = new Set();
  line.trim().split('').forEach((cell, x) => {
    if (cell === '#') {
      xCoords.add(x);
    }
  });
  return xCoords;
});

const points = [];
rows.forEach((row, y) => row.forEach(x => points.push([x, y])));

const squares = new Set();
//part 1
let part1 = 0;
//part 2
let part2 = 0;

for (let i = 0; i < points.length; i++) {
  const [x1, y1] = points[i];
  for (let j = i + 1; j < points.length; j++) {
    const [x2, y2] = points[j];
    const dx = x2 - x1;
    const dy = y2 - y1;

    for (const direction of [-1, 1]) {
      const rx = -dy * direction;
      const ry = dx * direction;
      const x3 = x2 + rx;
      const y3 = y2 + ry;
      const x4 = x1 + rx;
      const y4 = y1 + ry;

      if (
        y3 >= 0 && y3 < rows.length && rows[y3].has(x3) &&
        y4 >= 0 && y4 < rows.length && rows[y4].has(x4)
      ) {
        const corners = [[x1, y1], [x2, y2], [x3, y3], [x4, y4]];
        corners.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
        const squareKey = corners.map(([x, y]) => `${x},${y}`).join(';');

        if (squares.has(squareKey)) continue;
        squares.add(squareKey);

        if (dx === 0 || dy === 0) {
          part1++;
        } else {
          part2++;
        }
      }
    }
  }
}

console.log("Part 1: ",part1);
console.log("Part 2: ",part2);
