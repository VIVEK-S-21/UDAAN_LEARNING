// Name: Vivek Singh - Question 1: Opening the shop for the day
const SHOP = "Sharma Mobile Point";
const GST_PERCENT = 18;
const OPENING_FLOAT = 2000;

let cashInDrawer = OPENING_FLOAT; // Mutable drawer balance
let billsToday = 0; // Counter for bills generated today
let lastCustomer; // Intentionally undefined until first sale

const counter = { staff: "Vikas", shift: "morning" }; // const protects binding, not properties
let openTime = "10:00";

const formAmount = "845.35";
const formQty = "2";

console.log(`${SHOP} is open`);
console.log(`Cash in drawer: ${cashInDrawer} | Bills today: ${billsToday}`);
console.log(`Last customer: ${lastCustomer} -> ${typeof lastCustomer}`);

cashInDrawer += 845.35; // Add first sale to drawer
billsToday++; // Increment bill count
lastCustomer = "Rohit Verma";

console.log("After the first sale");
console.log(`Cash in drawer: ${cashInDrawer.toFixed(2)} | Bills today: ${billsToday}`);
console.log(`Last customer: ${lastCustomer}`);

counter.staff = "Anjali"; // Mutating property on const object is allowed
// counter = { staff: "Rahul", shift: "evening" }; // TypeError: Assignment to constant variable.
console.log("The object was changed:", counter);

{
  let openTime = "11:00"; // Block-scoped shadow variable
  console.log(`Inside the block: ${openTime}`);
}
console.log(`Outside the block: ${openTime}`);

console.log(`form values: ${formAmount} ${formQty} -> ${typeof formAmount} ${typeof formQty}`);
console.log(`Joined by mistake: ${formAmount + formQty}`); // String concatenation
const numericAmount = Number(formAmount);
const numericQty = Number(formQty);
console.log(`Converted properly: ${numericAmount + numericQty}`);
console.log(`Rounded for display: ${(numericAmount * numericQty).toFixed(2)}`);

const gstOn1000 = (1000 * GST_PERCENT) / 100;
console.log(`GST on 1000 rupees: ${gstOn1000}`);
console.log(`Drawer above the float? ${cashInDrawer > OPENING_FLOAT}`);
console.log(`Is the drawer amount a whole number? ${Number.isInteger(cashInDrawer)}`);