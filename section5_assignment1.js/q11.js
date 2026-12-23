// Name: Vivek Singh | Program: q11.js (Question 11 - Cutting a string into pieces)
const invoiceId = "SMP-2026-07-000472-KB";
const phone = "9876543210";
const fullName = "Rohit Verma";
const longNote = "Customer wants a screen replacement, original part only, will collect on Saturday";

console.log("Invoice id:", invoiceId);
console.log("Shop code :", invoiceId.slice(0, 3));
console.log("Year      :", invoiceId.slice(4, 8));
console.log("Month     :", invoiceId.slice(9, 11));
console.log("Serial    :", invoiceId.slice(12, 18));
console.log("Branch    :", invoiceId.slice(19, 21));

console.log("slice with negative numbers counts from the end");
console.log("slice(-2)     :", invoiceId.slice(-2));
console.log("slice(-9, -3) :", invoiceId.slice(-9, -3));
// substring() clamps negative arguments to 0
console.log("substring(-2) :", invoiceId.substring(-2), "<- it treats -2 as 0");
// substring() swaps start and end when start > end; slice() returns ""
console.log("slice(8, 4)    :", JSON.stringify(invoiceId.slice(8, 4)), "<- empty");
console.log("substring(8, 4):", JSON.stringify(invoiceId.substring(8, 4)), "<- swapped and worked");

console.log("Phone number:", phone);
console.log("Operator circle code (first 4):", phone.slice(0, 4));
console.log("Last four digits               :", phone.slice(-4));
console.log("Middle part                    :", phone.slice(4, 8));
console.log("Everything except the last two :", phone.slice(0, -2));
console.log("Masked for the screen          :", phone.slice(0, 2) + "****" + phone.slice(-4));

const spacePos = fullName.indexOf(" ");
const firstName = fullName.slice(0, spacePos);
const lastName = fullName.slice(spacePos + 1);
console.log("Full name :", fullName);
console.log("First name:", firstName);
console.log("Last name :", lastName);
console.log("Initials  :", firstName.slice(0, 1) + lastName.slice(0, 1));

const preview = longNote.slice(0, 37) + "...";
console.log("Preview:", preview);
console.log("Preview length:", preview.length);