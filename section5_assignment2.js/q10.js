// Name: Vivek Singh - Question 10: Functions that call themselves
const PRICES = {
  "screen guard": 99,
  "back cover": 149,
  charger: 449,
  cable: 199,
  earphones: 599,
};

const PACKS = {
  "Starter Pack": [
    ["screen guard", 1],
    ["back cover", 1],
  ],
  "Power Pack": [
    ["charger", 1],
    ["cable", 2],
  ],
  "Complete Kit": [
    ["Starter Pack", 2],
    ["Power Pack", 1],
    ["earphones", 1],
  ],
};

const emis = [2000, 2000, 2000, 2000, 2000, 2000];

function packPrice(name) {
  if (Object.hasOwn(PRICES, name)) return PRICES[name]; // Base case: leaf item
  return PACKS[name].reduce((sum, [child, qty]) => sum + packPrice(child) * qty, 0);
}

function pieceCount(name) {
  if (Object.hasOwn(PRICES, name)) return 1; // Base case: 1 physical item
  return PACKS[name].reduce((sum, [child, qty]) => sum + pieceCount(child) * qty, 0);
}

function showTree(name, level = 0) {
  const indent = "  ".repeat(level);
  console.log(`${indent}${name} (${packPrice(name)})`);
  if (PACKS[name]) {
    for (const [child] of PACKS[name]) {
      showTree(child, level + 1);
    }
  }
}

for (const packName of Object.keys(PACKS)) {
  console.log(`${packName} price ${packPrice(packName)} pieces ${pieceCount(packName)}`);
}
console.log("What is inside the Complete Kit");
showTree("Complete Kit");

function countdown(n) {
  if (n <= 0) {
    console.log("Ready to hand over"); // Base case stops recursion
    return;
  }
  console.log(`Packing item ${n}`);
  countdown(n - 1);
}

function sumLoop(arr) {
  let total = 0;
  for (const v of arr) total += v;
  return total;
}

function sumRecursive(arr) {
  if (arr.length === 0) return 0; // Base case
  return arr[0] + sumRecursive(arr.slice(1));
}

function noStop(depth) {
  if (depth >= 1) {
    console.log("this would have crashed without a limit"); // Without a base case, this causes RangeError: Maximum call stack size exceeded
    return;
  }
  noStop(depth + 1);
}

console.log("Packing countdown");
countdown(3);
console.log("Loop:", sumLoop(emis));
console.log("Recursion:", sumRecursive(emis));
noStop(0);