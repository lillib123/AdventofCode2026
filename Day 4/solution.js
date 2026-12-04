const fs = require('fs');
const path = require('path');
// const filePath = path.join(__dirname, 'testData.txt');
const filePath = path.join(__dirname, 'data.txt');
const data = fs.readFileSync(filePath, 'utf8');
const lines = data.split(/\r?\n/);

let total = 0;
lines.forEach(line => {
  total+=getShortestRepeatingSubstring(line.trim());
});

console.log("Part 1: ",total);

function getShortestRepeatingSubstring(str) {
  const lineLength = str.length;

  for (let currentLength=1; currentLength<=lineLength; currentLength++) {
    let isValid = true;

    for (let k=0; k<currentLength; k++) {
      let resolvedChar;

      for (let i=k; i<lineLength; i+=currentLength) {
        const currentCharacter = str[i];
        if (currentCharacter === "?") continue;
        if (!resolvedChar) {
          resolvedChar = currentCharacter;
        } else if (resolvedChar !== currentCharacter) {
          isValid = false;
          break;
        }
      }

      if (!isValid) break;
    }

    if (isValid) {
      return currentLength;
    }
  }

  return lineLength;
}