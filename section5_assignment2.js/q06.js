// Name: Vivek Singh - Question 6: The weekly sales grid
const days = ["Mon", "Tue", "Wed"];
const counters = ["Recharge", "Repair", "Accessories"];
const sales = [
  [4200, 8600, 1900],
  [3800, 5400, 2600],
  [5100, 7200, 3300],
];

console.log("SALES GRID");
let header = "Day".padEnd(8);
for (const counter of counters) {
  header += counter.padStart(12);
}
console.log(header);

for (let d = 0; d < days.length; d++) {
  let row = days[d].padEnd(8);
  for (let c = 0; c < counters.length; c++) {
    row += String(sales[d][c]).padStart(12);
  }
  console.log(row);
}

console.log("Total per day");
for (let d = 0; d < days.length; d++) {
  let dayTotal = 0;
  for (let c = 0; c < counters.length; c++) {
    dayTotal += sales[d][c];
  }
  console.log(`${days[d]}: ${dayTotal}`);
}

console.log("Total per counter");
for (let c = 0; c < counters.length; c++) {
  let counterTotal = 0;
  for (let d = 0; d < days.length; d++) {
    counterTotal += sales[d][c];
  }
  console.log(`${counters[c].padEnd(12)}: ${counterTotal}`);
}

let maxVal = -Infinity;
let maxDay = "";
let maxCounter = "";
for (let d = 0; d < days.length; d++) {
  for (let c = 0; c < counters.length; c++) {
    if (sales[d][c] > maxVal) {
      maxVal = sales[d][c];
      maxDay = days[d];
      maxCounter = counters[c];
    }
  }
}
console.log(`Best single figure: ${maxVal} at ${maxCounter} on ${maxDay}`);

console.log("break stops only the loop it is inside:");
for (let d = 0; d < days.length; d++) {
  for (let c = 0; c < counters.length; c++) {
    if (sales[d][c] > 5000) {
      console.log(`${days[d]}: found ${sales[d][c]}, stopping this row`);
      break;
    }
  }
}

console.log("A label stops both loops at once:");
outer: for (let d = 0; d < days.length; d++) {
  for (let c = 0; c < counters.length; c++) {
    if (sales[d][c] > 5000) {
      console.log(`found ${sales[d][c]} on ${days[d]}, stopping everything`);
      break outer;
    }
  }
}

console.log("Stock bar chart");
const barCounts = [3, 4, 5];
for (let d = 0; d < days.length; d++) {
  let bar = "";
  for (let k = 0; k < barCounts[d]; k++) {
    bar += "#";
  }
  console.log(`${days[d]} ${bar}`);
}