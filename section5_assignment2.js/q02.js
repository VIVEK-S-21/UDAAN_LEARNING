// Name: Vivek Singh - Question 2: Deciding what to charge
const billAmount = 1450;
const isRegular = true;
const couponCode = "save10";
const walletBalance = 0;
const stockLeft = 3;

if (billAmount >= 1000) {
  console.log("Bill is above 1000, free delivery applies");
}

if (isRegular) {
  console.log("Regular customer, greet by name");
} else {
  console.log("Welcome to Sharma Mobile Point");
}

let discountSlab = 0;
// Only the first matching branch runs in an if / else if ladder
if (billAmount >= 5000) {
  discountSlab = 20;
} else if (billAmount >= 2000) {
  discountSlab = 15;
} else if (billAmount >= 1000) {
  discountSlab = 10;
} else if (billAmount >= 500) {
  discountSlab = 5;
}
console.log(`Discount slab: ${discountSlab}%`);

let extraDiscount = 0;
if (couponCode) {
  if (billAmount >= 1000) {
    extraDiscount = 5;
    console.log("Coupon accepted, 5% extra added");
  } else {
    console.log("Coupon requires a bill of 1000 or above");
  }
} else {
  console.log("No coupon applied");
}

const totalDiscountPercent = discountSlab + extraDiscount;
const discountAmount = (billAmount * totalDiscountPercent) / 100;
const payable = billAmount - discountAmount;

console.log(`Total discount: ${totalDiscountPercent}% = ${discountAmount}`);
console.log(`Payable: ${payable.toFixed(2)}`);

if (isRegular && billAmount >= 1000 && stockLeft > 0) {
  console.log("Offer a free screen guard");
}

if (!couponCode || walletBalance === 0) {
  console.log("Suggest a wallet top up");
}

if (walletBalance) {
  console.log("Wallet has balance");
} else {
  console.log("This branch runs even when the balance is a real, valid 0"); // 0 is falsy
}

const referralCode = null;
if (referralCode === null || referralCode === undefined) {
  console.log("No referral code was given");
}

console.log(`Stock warning: ${stockLeft}`);
if (stockLeft === 0) {
  console.log("Out of stock");
} else if (stockLeft <= 5) {
  console.log("Low stock, reorder today");
} else {
  console.log("Stock is fine");
}