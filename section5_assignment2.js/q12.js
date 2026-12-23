// Name: Vivek Singh - Question 12: Dates and JSON
const billedAt = new Date("2026-07-27T11:20:00");
const sale = {
  invoice: "SMP-2026-07-000472-KB",
  customer: "Rohit Verma",
  items: ["Screen Guard", "Back Cover"],
  payable: 1232.5,
  paid: true,
  coupon: null,
};

const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

console.log("The date object:", billedAt.toString());
console.log("getFullYear():", billedAt.getFullYear());
console.log("getMonth():", billedAt.getMonth(), "<- months start at 0, so 6 means July");
console.log("getDate():", billedAt.getDate());
console.log("getDay():", billedAt.getDay(), "<- Sunday is 0");
console.log("getHours():", billedAt.getHours());
console.log("getMinutes():", billedAt.getMinutes());

const readable = `${DAYS[billedAt.getDay()]}, ${billedAt.getDate()} ${MONTHS[billedAt.getMonth()]} ${billedAt.getFullYear()}`;
const paddedTime = `${String(billedAt.getHours()).padStart(2, "0")}:${String(billedAt.getMinutes()).padStart(2, "0")}`;
console.log("Readable date:", readable);
console.log("Padded time:", paddedTime);
console.log("toLocaleDateString:", billedAt.toLocaleDateString("en-IN"));
console.log("toISOString:", billedAt.toISOString().slice(0, 10));

const warrantyEnd = new Date(billedAt);
warrantyEnd.setMonth(warrantyEnd.getMonth() + 6);
const pickupDue = new Date(billedAt.getTime() + 3 * 24 * 60 * 60 * 1000);
const daysBetween = Math.round((pickupDue - billedAt) / (1000 * 60 * 60 * 24));

console.log("Warranty ends on:", warrantyEnd.toLocaleDateString("en-IN"));
console.log("Repair pickup due:", pickupDue.toLocaleDateString("en-IN"));
console.log("Days in between:", daysBetween);
console.log("Billed on a weekend:", billedAt.getDay() === 0 || billedAt.getDay() === 6);

const jsonText = JSON.stringify(sale);
console.log("JSON.stringify:\n" + jsonText);
console.log(`Its type: ${typeof jsonText}  length: ${jsonText.length}`);
console.log("With indentation:\n" + JSON.stringify(sale, null, 2));
console.log("Only some keys:", JSON.stringify(sale, ["invoice", "payable"]));

const parsed = JSON.parse(jsonText);
console.log(`After JSON.parse: ${parsed.customer} paid ${parsed.payable}`);
console.log("payable is a real number again:", typeof parsed.payable);
console.log("The items array survived:", Array.isArray(parsed.items), parsed.items);
console.log("Same values, different object:", parsed !== sale);

const dateJson = JSON.stringify({ billedAt });
const parsedDateObj = JSON.parse(dateJson);
console.log("A date turns into text:", dateJson);
console.log("After parsing it is a string:", typeof parsedDateObj.billedAt); // JSON has no Date literal