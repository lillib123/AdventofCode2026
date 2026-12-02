const fs = require('fs');
const path = require('path');
// const filePath = path.join(__dirname, 'testData.txt');
const filePath = path.join(__dirname, 'data.txt');
const data = fs.readFileSync(filePath, 'utf8');

const lines = data.split(/\r?\n/);
const waypoints = lines[0].trim().repeat(100000).split('');
const directions = lines[1].trim().split('');
const map = new Map();

waypoints.forEach((waypoint,i) => {
  if (map.has(waypoint)) {
    map.get(waypoint).push(i);
  } else if (i !== 0) {
    map.set(waypoint,[i]);
  }
});

//part 2
let colors = ['r','v','b','g','y','o'];
let part2Distance = 0;

colors = colors.map(c => {
  const count = directions.filter(d => d === c).length;
  part2Distance = map.has(c) && count ? map.get(c).filter(c => c > part2Distance)[count-1] : part2Distance;
});

//part 1
let part1Distance = 0;
let previousIndex;

directions.forEach(direction => {
  let index = map.get(direction).find(i => previousIndex ? i>previousIndex : true);
  part1Distance += (index-(previousIndex||0));
  previousIndex = index;
});

console.log("Part 1: ",part1Distance);
console.log("Part 2: ",part2Distance)