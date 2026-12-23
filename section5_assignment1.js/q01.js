// Name: Vivek Singh | Program: q01.js (Question 1 - The first script for the shop)
const SHOP_NAME = "Sharma Mobile Point";
const CITY = "Karol Bagh, Delhi";
const GST_PERCENT = 18;
// let is for things that do change
let customerName = "Rohit";
let rechargeAmount = 239;
let isPaid = false;
let simPrice = 49, screenGuard = 99, cover = 149;

console.log("Welcome to " + SHOP_NAME);
console.log("Location:", CITY);
console.log("Customer: " + customerName + " | Recharge: " + rechargeAmount + " | Paid: " + isPaid);

customerName = "Rohit Verma";
rechargeAmount = 299;
isPaid = true;

console.log("After the update");
console.log("Customer:", customerName, " Recharge:", rechargeAmount, "Paid:", isPaid);

// const SHOP_NAME = "Other Shop"; // TypeError: Assignment to constant variable.

let counterStaff = "Vikas";
{
    let counterStaff = "Anjali"; // Block-scoped let shadows outer variable inside {}
    console.log("Inside the block, counterStaff is " + counterStaff);
}
console.log("Outside the block, counterStaff is " + counterStaff);

{
    var leakedVar = "I escaped the block"; // var is function/global-scoped, not block-scoped (avoided today)
}
console.log("var leaked out: " + leakedVar);

let unassignedValue;
console.log("Declared but not given a value: " + unassignedValue + " of type " + typeof unassignedValue);

console.log("Multiple values in one statement:");
console.log(simPrice, screenGuard, cover);
console.log("Total accessories: " + (simPrice + screenGuard + cover));