// Name: Vivek Singh | Program: q06.js (Question 6 - Deciding who gets the offer)
const billAmount = 1174;
const isRegularCustomer = true;
const hasCoupon = false;
const walletBalance = 0;
let referralCode = null;

console.log("Bill above 1000 AND regular customer:", billAmount > 1000 && isRegularCustomer);
console.log("Regular customer OR has a coupon :", isRegularCustomer || hasCoupon);
console.log("Does NOT have a coupon             :", !hasCoupon);
console.log("Combined rule                      :", (billAmount > 1000 && isRegularCustomer) || hasCoupon);

// Short-circuit evaluation skips the right-hand operand once the outcome is determined
console.log("false && anything ->", false && (billAmount / 0 > 0));
console.log("true || anything  ->", true || (billAmount / 0 > 0));

const customerName = "";
console.log("Empty name falls back to:", customerName || "Guest");

// || treats 0 as falsy; ?? only falls back for null or undefined
console.log("Wallet shown with ||", walletBalance || "no balance", "<- 0 is falsy, so this is wrong");
console.log("Wallet shown with ??", walletBalance ?? "no balance", "<- ?? only reacts to null and undefined");

console.log("Referral shown with ??", referralCode ?? "none given");
referralCode ??= "WALKIN";
console.log("Referral after ??=    ", referralCode);

const discountPercent = billAmount >= 1000 ? 10 : 0;
const discount = Number((billAmount * discountPercent / 100).toFixed(1));
const finalAmount = Number((billAmount - discount).toFixed(1));
const tier = billAmount >= 2000 ? "Gold" : billAmount >= 1000 ? "Silver" : "Bronze";
const message = isRegularCustomer ? "Thank you for coming back" : "Welcome to our shop";
const freeDelivery = billAmount >= 1000 ? "yes" : "no";

console.log("Discount percent:", discountPercent);
console.log("Discount        :", discount);
console.log("Final amount    :", finalAmount);
console.log("Customer tier   :", tier);
console.log("Message         :", message);
console.log("Free delivery   :", freeDelivery);