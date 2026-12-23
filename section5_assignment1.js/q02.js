// Name: Vivek Singh | Program: q02.js (Question 2 - Every kind of value the shop deals with)
const shopName = "Sharma Mobile Point";
const discount = 12.5; // number, there is no separate float in JS
const rechargeAmount = 239; // string / number per given block
const isPaid = true; // boolean
const upiId = null; // null: we know there is no value
let deliveryBoy; // undefined: nothing was ever put in
const dailyTarget = 250000n; // bigint, for very large whole numbers
const receiptTag = Symbol("receipt");
const plan = { name: "Smart 239", validity: 28 };
const brands = ["Samsung", "Redmi", "Vivo"];

console.log("shopName        ", shopName, "-> " + typeof shopName);
console.log("rechargeAmount  ", rechargeAmount, "-> " + typeof rechargeAmount);
console.log("discount        ", discount, "-> " + typeof discount);
console.log("isPaid          ", isPaid, "-> " + typeof isPaid);
console.log("upiId           ", upiId, "-> " + typeof upiId);
console.log("deliveryBoy     ", deliveryBoy, "-> " + typeof deliveryBoy);
console.log("dailyTarget     ", dailyTarget + "n", "-> " + typeof dailyTarget);
console.log("receiptTag      ", receiptTag.toString(), "-> " + typeof receiptTag);

// typeof null is "object" due to a 1995 JS implementation bug that cannot be changed without breaking the web
console.log("typeof null is object which is wrong, but it can never be changed now");
console.log("null == undefined ", null == undefined);
console.log("null === undefined", null === undefined);

const invalidNum = Number("two hundred");
console.log("Number('two hundred')", invalidNum, "typeof", typeof invalidNum);
console.log("Is it NaN?        ", Number.isNaN(invalidNum));
console.log("NaN === NaN       ", NaN === NaN, "(nothing equals NaN, not even itself)");

console.log("1/0               ", 1 / 0);
console.log("-1/0              ", -1 / 0);
console.log("Is 239 a whole number? ", Number.isInteger(239));
console.log("Is 12.5 a whole number?", Number.isInteger(12.5));
console.log("Biggest safe number", Number.MAX_SAFE_INTEGER);

console.log("plan ->", typeof plan);
console.log("brands ->", typeof brands, "but Array.isArray says", Array.isArray(brands));

const floatSum = 0.1 + 0.2;
console.log("0.1 + 0.2 =", floatSum);
// Money is rounded before display to avoid IEEE-754 binary floating-point representation drift
console.log("Which is why money is rounded: " + floatSum.toFixed(2));