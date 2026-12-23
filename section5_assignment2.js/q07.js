// Name:Vivek Singh - Question 7: The shop's own functions
console.log("Called before it is declared:", addGst(1000)); // Function declarations are hoisted

function addGst(amount) {
  return Number((amount * 1.18).toFixed(2));
}

const applyDiscount = function (amount, percent) {
  return Number((amount * (1 - percent / 100)).toFixed(2));
};

const roundMoney = (amount) => Math.round(amount * 100) / 100;

const billLine = (item, rate, qty) => {
  const lineTotal = (rate * qty).toFixed(2);
  return `${item.padEnd(16)} ${String(rate).padStart(6)} ${String(qty).padStart(4)} ${lineTotal.padStart(8)}`;
};

const printDivider = (width) => {
  console.log("-".repeat(width));
};

const deliveryCharge = (distanceKm) => {
  if (distanceKm <= 5) return 0; // Early return: nothing after it runs
  return Math.round(distanceKm * 6.5);
};

const splitBill = (total, people) => ({
  each: roundMoney(total / people),
  total,
  people,
});

const greet = (name, title) => `Hello ${title} ${name}`; // Missing title becomes undefined

console.log("GST on 995:", addGst(995));
console.log("10% off 995:", applyDiscount(995, 10));
console.log("Both together:", addGst(applyDiscount(995, 10)));

console.log(billLine("Screen Guard", 99, 2));
console.log(billLine("Back Cover", 149, 1));

const dividerResult = printDivider(36);
printDivider(10);
console.log("printDivider returned:", dividerResult);

console.log("Delivery for 2 km:", deliveryCharge(2));
console.log("Delivery for 9 km:", deliveryCharge(9));

const split = splitBill(1232.5, 3);
console.log("Split bill:", split);
console.log("Each person pays:", split.each);

console.log("Both given:", greet("Sharma", "Mr"));
console.log("One missing:", greet("Sharma"));