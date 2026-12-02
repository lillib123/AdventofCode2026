const fs = require('fs');
const path = require('path');
// const filePath = path.join(__dirname, 'testData.txt');
const filePath = path.join(__dirname, 'data.txt');
const data = fs.readFileSync(filePath, 'utf8');

const lines = data.split(/\r?\n/);
const ids = {};

for (const idNumber of lines) {
  if (!ids[idNumber]) {
    ids[idNumber] = 1;
  } else {
    ids[idNumber]+=1;
  }
}

const sorted = Object.entries(ids).sort(([,a],[,b]) => b-a);

//part 1
const top = sorted.slice(0,3).reduce((acc, [key]) => acc * Number(key), 1);
//part 2
const bottom = sorted.slice(-3).reduce((acc, [key]) => acc * Number(key), 1);

console.log("Part 1: ",top);
console.log("Part 2: ",bottom);