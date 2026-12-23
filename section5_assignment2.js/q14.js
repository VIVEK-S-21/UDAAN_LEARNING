// Name: Vivek Singh - Question 14: Working with objects
const sale = {
  invoice: "SMP-2026-07-000472-KB",
  customer: "rohit verma",
  counter: "Accessories",
  amount: 1450,
  gst: 261,
  paid: true,
};
const pairs = [
  ["Recharge", 838],
  ["Repair", 3300],
  ["Accessories", 2147],
];

console.log("Keys:", Object.keys(sale));
console.log("Values:", Object.values(sale));
console.log("Every field, one per line:");
for (const [k, v] of Object.entries(sale)) {
  console.log(`${k.padEnd(10)}: ${v}`);
}

const numericEntries = Object.entries(sale).filter(([, v]) => typeof v === "number");
const numericTotal = numericEntries.reduce((sum, [, v]) => sum + v, 0);
console.log("Numeric fields:", numericEntries);
console.log("Their total:", numericTotal);

console.log("Has a 'coupon' field?", "coupon" in sale, "|", Object.hasOwn(sale, "coupon"));
console.log("Has an 'amount' field?", Object.hasOwn(sale, "amount"));

const copyWithDiscount = { ...sale, amount: 1305 };
console.log(`Original amount: ${sale.amount} | Copy amount: ${copyWithDiscount.amount}`);

const merged = Object.assign({}, sale, { paid: false });
console.log(`Merged, paid is now: ${merged.paid} original still: ${sale.paid}`);

const rates = Object.freeze({ gst: 18, delivery: 30 });
rates.gst = 5; // Ignored silently in sloppy mode; throws TypeError in strict mode
console.log("After trying to change a frozen object:", rates);
console.log("Is it frozen?", Object.isFrozen(rates));

const fromPairs = Object.fromEntries(pairs);
console.log("From pairs:", fromPairs);
console.log("Back to pairs:", Object.entries(fromPairs));

const toTitleCase = (str) =>
  str
    .split(" ")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
    .join(" ");

console.log("Name as stored:", sale.customer);
console.log("Title case:", toTitleCase(sale.customer));

const parts = sale.invoice.split("-");
console.log("Invoice parts:", parts);
console.log("Serial number:", Number(parts[3]));
console.log("Branch:", parts.at(-1));

const summary = [sale.customer, sale.counter, `Rs ${sale.amount}`, sale.paid ? "PAID" : "DUE"].join(" | ");
console.log("Summary:", summary);

console.log("EMI plan:");
Array.from({ length: 6 }, (_, i) => console.log(`Month ${i + 1}: 2000.00`));
console.log("A row of six zeros:", new Array(6).fill(0));