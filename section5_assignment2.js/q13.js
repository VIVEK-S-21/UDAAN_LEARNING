// Name: Vivek Singh - Question 13: The array toolbox
const sales = [
  { invoice: "REC-0001", customer: "Rohit", counter: "Recharge", amount: 239, paid: true },
  { invoice: "ACC-0002", customer: "Meena", counter: "Accessories", amount: 697, paid: true },
  { invoice: "REP-0003", customer: "Salim", counter: "Repair", amount: 2400, paid: false },
  { invoice: "ACC-0004", customer: "Anjali", counter: "Accessories", amount: 1450, paid: true },
  { invoice: "REC-0005", customer: "Farhan", counter: "Recharge", amount: 599, paid: true },
  { invoice: "REP-0006", customer: "Rohit", counter: "Repair", amount: 900, paid: false },
];
const counters = ["Recharge", "Repair", "Accessories"];

const labels = sales.map((s) => `${s.invoice} ${s.customer}`);
const withGst = sales.map((s) => Number((s.amount * 1.18).toFixed(2)));
console.log("map ->", labels);
console.log("Amounts with GST:", withGst);

const unpaid = sales.filter((s) => !s.paid);
console.log(`Unpaid bills: ${unpaid.length}`);
unpaid.forEach((s) => console.log(`${s.invoice} ${s.customer} ${s.amount}`));

const accAbove500 = sales
  .filter((s) => s.counter === "Accessories" && s.amount > 500)
  .map((s) => s.invoice);
console.log("Accessory sales above 500:", accAbove500);

const dayTotal = sales.reduce((sum, s) => sum + s.amount, 0);
const collected = sales.filter((s) => s.paid).reduce((sum, s) => sum + s.amount, 0);
const pending = dayTotal - collected;
console.log("reduce day total:", dayTotal);
console.log(`Collected: ${collected} | Pending: ${pending}`);

const byCounter = sales.reduce((acc, s) => {
  acc[s.counter] = (acc[s.counter] || 0) + s.amount;
  return acc;
}, {});
console.log("Total per counter:", byCounter);

const firstBig = sales.find((s) => s.amount > 1000);
const firstBigIdx = sales.findIndex((s) => s.amount > 1000);
const missing = sales.find((s) => s.amount > 50000);
console.log("First bill above 1000:", `${firstBig.invoice} ${firstBig.customer}`);
console.log("Its position:", firstBigIdx);
console.log("A search that fails:", missing);

console.log("Any unpaid bills?", sales.some((s) => !s.paid));
console.log("Are all bills paid?", sales.every((s) => s.paid));
console.log("Are all above 100?", sales.every((s) => s.amount > 100));
console.log("Does Rohit appear?", sales.some((s) => s.customer === "Rohit"));
console.log("Is 'Repair' a counter?", counters.includes("Repair"));
console.log("At position", counters.indexOf("Repair"));

// Copy with spread because Array.prototype.sort mutates in place
const sortedDesc = [...sales].sort((a, b) => b.amount - a.amount);
console.log("Biggest first:");
sortedDesc.forEach((s) => console.log(`${s.amount} ${s.customer}`));
console.log("Original order untouched:", sales[0].invoice);

const customersAZ = sales.map((s) => s.customer).sort((a, b) => a.localeCompare(b));
console.log("Customers A to Z:", customersAZ);

const nums = [10, 9, 100, 1];
console.log("Numbers sorted wrongly without a comparator:", [...nums].sort()); // UTF-16 string sort
console.log("Numbers sorted correctly:", [...nums].sort((a, b) => a - b));

const repairJobs = sales
  .filter((s) => s.counter === "Repair")
  .sort((a, b) => b.amount - a.amount)
  .map((s) => ({ who: s.customer, amount: s.amount }));
console.log("Repair jobs, biggest first:", repairJobs);