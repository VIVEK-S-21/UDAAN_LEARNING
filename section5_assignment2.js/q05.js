// Name: Vivek Singh - Question 5: Waiting, skipping and stopping
const queue = ["Rohit", "Meena", "CANCELLED", "Salim", "Anjali", "CANCELLED", "Farhan"];
const DRAWER_LIMIT = 3000;
const sales = [845, 1200, 449, 990, 2400];
let drawer = 2000;
const lookingFor = "Salim";

let deposits = 0;
while (drawer < DRAWER_LIMIT) {
  drawer += 400;
  deposits++;
  console.log(`Deposit ${deposits}: drawer is now ${drawer}`);
}
console.log(`Drawer reached the limit after ${deposits} deposits`);

let attempts = 0;
do {
  attempts++;
  console.log(`Card machine attempt ${attempts}`);
} while (attempts < 3);

let x = 100;
console.log("while with a false condition prints nothing:");
while (x < 10) {
  console.log("Should not print");
}
console.log("do...while with the same false condition:");
do {
  console.log("printed once anyway"); // Post-test loop always executes its body once
} while (x < 10);

console.log("Serving the queue, skipping cancelled tokens:");
let servedCount = 0;
for (const token of queue) {
  if (token === "CANCELLED") continue;
  servedCount++;
  console.log(`${servedCount}. ${token}`);
}
console.log(`Served ${servedCount} of ${queue.length} tokens`);

console.log("Adding up sales until the drawer limit is crossed:");
let acceptedCash = 0;
for (const sale of sales) {
  if (acceptedCash + sale > DRAWER_LIMIT) {
    console.log(`${sale} would cross the limit, stopping here`);
    break;
  }
  acceptedCash += sale;
  console.log(`+ ${sale} -> ${acceptedCash}`);
}
console.log(`Cash accepted: ${acceptedCash}`);

let foundIndex = -1;
for (let i = 0; i < queue.length; i++) {
  if (queue[i] === lookingFor) {
    foundIndex = i;
    break;
  }
}
console.log(`${lookingFor} is at position ${foundIndex} in the queue`);

let turns = 0;
while (true) {
  turns++;
  if (turns >= 5) {
    console.log("Safety break after 5 turns"); // Guard prevents an infinite loop
    break;
  }
}