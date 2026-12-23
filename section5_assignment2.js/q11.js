// Name: Vivek Singh - Question 11: Math and Number
const payable = 1232.567;
const distanceKm = 7.4;
const itemsPerBox = 6;
const itemsToPack = 47;
const bigAmount = 124999.5;
const daySales = [845, 1200, 449, 990];

console.log("Math.round(1232.567):", Math.round(payable));
console.log("Math.floor(1232.567):", Math.floor(payable));
console.log("Math.ceil(1232.567):", Math.ceil(payable));
console.log("Math.trunc(-4.7):", Math.trunc(-4.7), "<- cuts the decimal off");
console.log("Math.floor(-4.7):", Math.floor(-4.7), "<- goes down, which is lower");

const boxesNeeded = Math.ceil(itemsToPack / itemsPerBox);
const fullBoxes = Math.floor(itemsToPack / itemsPerBox);
const leftover = itemsToPack % itemsPerBox;
console.log(`Boxes needed for ${itemsToPack} items: ${boxesNeeded}`);
console.log(`Full boxes only: ${fullBoxes}`);
console.log(`Items left over: ${leftover}`);

console.log("Math.max of the day's sales:", Math.max(...daySales));
console.log("Math.min of the day's sales:", Math.min(...daySales));
console.log("Math.abs(-250):", Math.abs(-250));
console.log("Math.sqrt(144):", Math.sqrt(144));
console.log("Math.pow(2, 10):", Math.pow(2, 10));
console.log("Math.sign(-45):", Math.sign(-45));

const roundedPaise = Math.round(payable * 100) / 100;
const fixedStr = payable.toFixed(2);
const fixedNum = Number(payable.toFixed(2));
console.log(`Money rounded to paise: ${roundedPaise} -> ${typeof roundedPaise}`);
console.log(`toFixed(2) gives: ${fixedStr} -> ${typeof fixedStr}`);
console.log(`Number(toFixed(2)): ${fixedNum} -> ${typeof fixedNum}`);
// Store exact integer paise (or DECIMAL in SQL) in databases rather than binary floats

const rand = Math.random();
const token = Math.floor(rand * 100) + 1;
console.log("A random token between 1 and 100:", token >= 1 && token <= 100 ? "in range" : "out of range");
console.log("Math.random() is always below 1:", rand < 1);

console.log("Number.isInteger(1232.567):", Number.isInteger(payable));
console.log("Number.isInteger(1232):", Number.isInteger(1232));
console.log("Number.isFinite(1/0):", Number.isFinite(1 / 0));
console.log("Number.isNaN(Number('ab')):", Number.isNaN(Number("ab")));
console.log("Number.parseFloat('7.4km'):", Number.parseFloat("7.4km"));
console.log("Number.parseInt('47 pcs'):", Number.parseInt("47 pcs"));

console.log("Plain:", bigAmount);
console.log("toFixed(2):", bigAmount.toFixed(2));
console.log("Indian grouping:", bigAmount.toLocaleString("en-IN"));
console.log(
  "As rupees:",
  bigAmount.toLocaleString("en-IN", { style: "currency", currency: "INR" })
);
console.log("toPrecision(4):", bigAmount.toPrecision(4));
console.log("Delivery for 7.4 km:", Math.round(distanceKm * 4.3));