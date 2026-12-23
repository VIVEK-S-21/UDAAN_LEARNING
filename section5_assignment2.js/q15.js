// Name: Vivek Singh - Question 15: The day book
const RAW_SALES = [
  "REC-0001 | rohit verma | Recharge | 239 | 1 | PAID | 2026-07-27T10:05:00",
  "ACC-0002 | MEENA kumari | Accessories | 99 | 3 | PAID | 2026-07-27T11:20:00",
  "REP-0003 | salim ansari | Repair | 2400 | 1 | DUE | 2026-07-27T12:45:00",
  "ACC-0004 | anjali SHARMA | Accessories | 449 | 2 | PAID | 2026-07-27T14:10:00",
  "REC-0005 | farhan khan | Recharge | 599 | 1 | PAID | 2026-07-27T16:30:00",
  "REP-0006 | rohit verma | Repair | 900 | 1 | DUE | 2026-07-27T17:15:00",
  "ACC-0007 | meena kumari | Accessories | 149 | 4 | PAID | 2026-07-27T18:00:00",
];

const SHOP = "Sharma Mobile Point";
const GST_PERCENT = 18;
const DAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const TODAY = new Date("2026-07-30T10:00:00");

const toTitleCase = (name) =>
  name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part[0].toUpperCase() + part.slice(1).toLowerCase())
    .join(" ");

const money = (value) => Number(value).toFixed(2);
const rupees = (value) =>
  `Rs ${Number(value).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

function parseSale(line) {
  const [invoice, customer, counter, rateStr, qtyStr, statusStr, tsStr] = line
    .split("|")
    .map((s) => s.trim());
  const rate = Number(rateStr);
  const qty = Number(qtyStr);
  const amount = rate * qty;
  const gst = Number(((amount * GST_PERCENT) / 100).toFixed(2));
  const total = Number((amount + gst).toFixed(2));
  const timestamp = new Date(tsStr);
  return {
    invoice,
    customer: toTitleCase(customer),
    counter,
    rate,
    qty,
    amount,
    gst,
    total,
    paid: statusStr.toUpperCase() === "PAID",
    status: statusStr.toUpperCase(),
    timestamp,
  };
}

function slotOf(sale) {
  const hour = sale.timestamp.getHours();
  switch (true) {
    case hour < 12:
      return "Morning";
    case hour < 17:
      return "Afternoon";
    default:
      return "Evening";
  }
}

const groupTotals = (list, keyOf) =>
  list.reduce((acc, item) => {
    const key = keyOf(item);
    acc[key] = Number(((acc[key] || 0) + item.total).toFixed(2));
    return acc;
  }, {});

const sales = RAW_SALES.map(parseSale);
const firstDate = sales[0].timestamp;
const readableDate = `${DAY_NAMES[firstDate.getDay()]}, ${firstDate.getDate()} ${MONTH_NAMES[firstDate.getMonth()]} ${firstDate.getFullYear()}`;

console.log(SHOP.toUpperCase());
console.log("DAY BOOK");
console.log(readableDate);
console.log(
  `${"INVOICE".padEnd(10)} ${"COUNTER".padEnd(12)} ${"CUSTOMER".padEnd(16)} ${"QTY".padStart(3)} ${"AMOUNT".padStart(9)} ${"STATUS".padEnd(6)}`
);
for (const s of sales) {
  console.log(
    `${s.invoice.padEnd(10)} ${s.counter.padEnd(12)} ${s.customer.padEnd(16)} ${String(s.qty).padStart(3)} ${money(s.total).padStart(9)} ${s.status.padEnd(6)}`
  );
}

const grandTotal = Number(sales.reduce((sum, s) => sum + s.total, 0).toFixed(2));
const collected = Number(sales.filter((s) => s.paid).reduce((sum, s) => sum + s.total, 0).toFixed(2));
const pending = Number((grandTotal - collected).toFixed(2));
const gstPayable = Number(sales.reduce((sum, s) => sum + s.gst, 0).toFixed(2));

console.log(`Bills          | ${sales.length}`);
console.log(`Grand total    | ${money(grandTotal)}`);
console.log(`Collected      | ${money(collected)}`);
console.log(`Pending        | ${money(pending)}`);
console.log(`GST to deposit | ${money(gstPayable)}`);

const byCounter = groupTotals(sales, (s) => s.counter);
const bySlot = groupTotals(sales, slotOf);
const byCustomer = groupTotals(sales, (s) => s.customer);

console.log("BY COUNTER");
for (const [k, v] of Object.entries(byCounter)) console.log(`${k.padEnd(14)} | ${rupees(v)}`);

console.log("BY TIME OF DAY");
for (const [k, v] of Object.entries(bySlot)) console.log(`${k.padEnd(14)} | ${rupees(v)}`);

console.log("BY CUSTOMER, BIGGEST FIRST");
Object.entries(byCustomer)
  .sort((a, b) => b[1] - a[1])
  .forEach(([k, v]) => console.log(`${k.padEnd(16)} | ${rupees(v)}`));

console.log("ACTION LIST");
const unpaid = sales.filter((s) => !s.paid).sort((a, b) => b.total - a.total);
if (unpaid.length === 0) {
  console.log("No pending follow-ups.");
} else {
  for (const s of unpaid) {
    const daysOld = Math.floor((TODAY - s.timestamp) / (1000 * 60 * 60 * 24));
    console.log(`Follow up ${s.customer} for ${rupees(s.total)} (${s.invoice}, ${daysOld} days old)`);
  }
}

console.log("QUICK CHECKS");
const countsByCustomer = sales.reduce((acc, s) => {
  acc[s.customer] = (acc[s.customer] || 0) + 1;
  return acc;
}, {});
const repeatCustomers = Object.entries(countsByCustomer)
  .filter(([, count]) => count > 1)
  .map(([name]) => name);

console.log("Any bill above 2500?", sales.some((s) => s.total > 2500));
console.log("Every bill above 200?", sales.every((s) => s.total > 200));
console.log("Biggest single bill:", Math.max(...sales.map((s) => s.total)));
console.log("Average bill:", (grandTotal / sales.length).toFixed(2));
console.log("Repeat customers:", repeatCustomers.join(", "));

const report = {
  shop: SHOP,
  date: firstDate.toISOString().slice(0, 10),
  bills: sales.length,
  grandTotal,
  collected,
  pending,
  gstPayable,
  byCounter,
};
const reportJson = JSON.stringify(report, null, 2);
console.log("JSON FOR THE ACCOUNTANT\n" + reportJson);
const roundTrip = JSON.parse(reportJson);
console.log(`Read back correctly? ${roundTrip.grandTotal === grandTotal} | type: ${typeof roundTrip.grandTotal}`);