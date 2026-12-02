const fs = require('fs');
const path = require('path');
// const filePath = path.join(__dirname, 'testData.txt');
const filePath = path.join(__dirname, 'data.txt');
const data = fs.readFileSync(filePath, 'utf8');

const lines = data.split(/\r?\n/);

lines.forEach(line => {
  line = line.trim();
  console.log(line);
});