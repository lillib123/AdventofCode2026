const fs = require('fs');
const path = require('path');
// const filePath = path.join(__dirname, 'testData.txt');
const filePath = path.join(__dirname, 'data.txt');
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

let count = 0;

for (let y1 = 0; y1 < rows.length; y1++) {
  if (rows[y1].size < 2) continue;
  const xArray = [...rows[y1]];
  for (let i = 0; i < xArray.length; i++) {
    for (let j = i + 1; j < xArray.length; j++) {
      const x1 = xArray[i];
      const x2 = xArray[j];
      const sideLength = Math.abs(x2 - x1);
      const y2 = y1 + sideLength;
      if (y2 < rows.length && rows[y2].has(x1) && rows[y2].has(x2)) {
        count++;
      }
    }
  }
}

console.log("Part 1: ", count);
