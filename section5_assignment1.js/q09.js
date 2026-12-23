// Name: Vivek Singh | Program: q09.js (Question 9 - Cleaning up what the customer typed)
const typedName = "  rOHIT   VERMA  ";
const typedCity = "karol bagh";
const invoiceNumber = "47";
const itemName = "Tempered Glass";
const price = 99;

console.log("As typed    :", JSON.stringify(typedName));
console.log("trim()      :", JSON.stringify(typedName.trim()));
console.log("trimStart() :", JSON.stringify(typedName.trimStart()));
console.log("trimEnd()   :", JSON.stringify(typedName.trimEnd()));

const cleaned = typedName.trim();
console.log("toUpperCase():", cleaned.toUpperCase());
console.log("toLowerCase():", cleaned.toLowerCase());

const lower = cleaned.toLowerCase();
const spacePos = lower.indexOf(" ");
const titleName =
    lower.slice(0, 1).toUpperCase() +
    lower.slice(1, spacePos + 1) +
    lower.slice(spacePos + 1, spacePos + 2).toUpperCase() +
    lower.slice(spacePos + 2);
console.log("Title case  :", titleName);

const citySpace = typedCity.indexOf(" ");
const titleCity =
    typedCity.slice(0, 1).toUpperCase() +
    typedCity.slice(1, citySpace + 1) +
    typedCity.slice(citySpace + 1);
console.log("City in title:", titleCity);

console.log("Invoice number:", "INV-" + invoiceNumber.padStart(5, "0"));
console.log("Another one   :", "INV-" + "308".padStart(5, "0"));
console.log("Card number   :", "1234".padStart(16, "*"));

console.log("A receipt line built with padEnd and padStart:");
console.log(itemName.padEnd(20, ".") + String(price).padStart(8, " "));
console.log("Screen Guard".padEnd(20, ".") + String(149).padStart(8, " "));
console.log("Charger".padEnd(20, ".") + String(449).padStart(8, " "));
console.log("=".repeat(28));
console.log("TOTAL".padEnd(20, " ") + String(99 + 149 + 449).padStart(8, " "));

console.log("repeat(3) :", "ha".repeat(3));
console.log("A divider :", "*-".repeat(12));