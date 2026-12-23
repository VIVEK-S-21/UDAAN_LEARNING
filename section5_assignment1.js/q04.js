// Name: Vivek Singh | Program: q04.js (Question 4 - The bill arithmetic)
const screenGuard = 99;
const backCover = 149;
const charger = 449;
const quantityCovers = 3;
const GST_PERCENT = 18;
const noteGiven = 2000;
let stock = 10;
const refund = -250;

const itemsTotal = screenGuard + backCover * quantityCovers + charger;
console.log("Items total:", itemsTotal);
console.log("99 + 149 * 3 + 449 =", 99 + 149 * 3 + 449);
console.log("(99 + 149) * 3 + 449 =", (99 + 149) * 3 + 449);

const gst = Number((itemsTotal * GST_PERCENT / 100).toFixed(2));
const payable = Number((itemsTotal + gst).toFixed(2));
// toFixed() returns a string rather than a numeric value
console.log("GST at 18% :", gst);
console.log("Payable    :", payable);
console.log("Rounded    :", payable.toFixed(2));
console.log("Math.round :", Math.round(payable));

const change = noteGiven - Math.round(payable);
console.log("Customer gave " + noteGiven + ", change to return:", change);
console.log("Hundred rupee notes to give:", Math.floor(change / 100));
console.log("Coins and small notes left :", change % 100);
console.log("Is the change an even number?", change % 2 === 0);

console.log("Storage in a 2^6 GB phone:", 2 ** 6, "GB");
console.log("Old way, Math.pow(2, 6)    :", Math.pow(2, 6));

console.log("Stock at open       :", stock);
stock++;
console.log("After one more came :", stock);
stock -= 2;
console.log("After two sales     :", stock);
// Postfix stock++ yields the previous value before incrementing; prefix ++stock increments first
console.log("stock++ returns the old value:", stock++, "and now stock is", stock);
console.log("++stock returns the new value:", ++stock);

console.log("Refund entered as " + refund + " shown to customer as", Math.abs(refund));
const unaryPlus = +"45";
console.log("Unary plus turns '45' into a number:", unaryPlus, "-> " + typeof unaryPlus);