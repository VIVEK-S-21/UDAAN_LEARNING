// Name: Vivek Singh - Question 4: Counting through the day
const prices = [99, 149, 449, 239, 1200];
const items = ["Screen Guard", "Back Cover", "Fast Charger", "Recharge", "Battery"];

let total = 0;
for (let i = 0; i < items.length; i++) {
  console.log(`${i + 1}. ${items[i].padEnd(15)} ${prices[i]}`);
  total += prices[i];
}
console.log(`Total            ${total}`);

console.log("Last three sales, newest first:");
for (let i = items.length - 1; i >= items.length - 3; i--) {
  console.log(`${items[i]} at ${prices[i]}`);
}

console.log("Every second item:");
for (let i = 0; i < items.length; i += 2) {
  console.log(items[i]);
}

// for...of iterates directly over element values
console.log("for...of gives the values:");
for (const item of items) {
  console.log(item);
}

// for...in iterates over enumerable keys (indices are strings)
console.log("for...in gives the positions:");
for (const idx in items) {
  console.log(`${idx} (${typeof idx}) -> ${items[idx]}`);
}

// entries() gives [index, value] pairs without string-index conversion
console.log("Both together with entries():");
for (const [i, item] of items.entries()) {
  console.log(`${i}: ${item} costs ${prices[i]}`);
}

let summary = "";
for (let i = 0; i < items.length; i++) {
  summary += (i === 0 ? "" : ", ") + items[i]; // Avoid trailing comma
}
console.log(`One line summary: ${summary}`);

console.log("Running total after each sale:");
let running = 0;
for (const price of prices) {
  running += price;
  console.log(`+ ${price} -> ${running}`);
}

const phonePrice = 12000;
const months = 6;
console.log(`EMI plan for a ${phonePrice} phone over ${months} months:`);
for (let m = 1; m <= months; m++) {
  console.log(`Month ${m}: ${(phonePrice / months).toFixed(2)}`);
}