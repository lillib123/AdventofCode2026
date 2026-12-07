const fs = require('fs');
const path = require('path');
// const filePath = path.join(__dirname, 'testData.txt');
const filePath = path.join(__dirname, 'data.txt');
const data = fs.readFileSync(filePath, 'utf8');
const buttons = data.trim().split(' ').map(button => button.slice(1, -1)).flatMap(item => Array(3).fill(item));

const allPossibleCommands = getAllPossibleCommands();
const possibleNumbers = new Set();
allPossibleCommands.forEach(commandSet => {
  let A = 0;
  commandSet.forEach(command => {
    if (command.includes('*')) {
      A *= Number(command.split('*')[1]);
    } else if (command.includes('/')) {
      A = Math.floor(A / Number(command.split('/')[1]));
    } else if (command.includes('->')) {
      command = command.split('->');
      A = Number(String(A).replaceAll(command[0], command[1]));
    } else if (command === 'oct') {
      A = Number(A).toString(8);
    } else if (command === 'bksp') {
      A = Number(String(A).slice(0,-1));
    } else {
      if (A === 0) {
        A = Number(command);
      } else {
        A = Number(String(A) + command);
      }
    }
  });

  possibleNumbers.add(Number(A));
});

console.log('Part 1: ',[...possibleNumbers].reduce((acc, num) => acc + num, 0));

function getAllPossibleCommands() {
  const commands = [];

  function backtrack(currentCommand, usedButtons) {
    if (currentCommand.length>0) {
      commands.push([...currentCommand]);
    }

    if (currentCommand.length===3) {
      return;
    }

    for (let buttonIndex=0; buttonIndex<buttons.length; buttonIndex++) {
      if (usedButtons[buttonIndex]) continue;

      usedButtons[buttonIndex] = true;
      currentCommand.push(buttons[buttonIndex]);

      backtrack(currentCommand, usedButtons);

      currentCommand.pop();
      usedButtons[buttonIndex] = false;
    }
  }

  backtrack([], new Array(buttons.length).fill(false));
  return commands;
}
