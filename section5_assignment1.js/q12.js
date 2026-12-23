// Name: Vivek Singh | Program: q12.js (Question 12 - Fixing and rewriting text)
const template = "Dear NAME, your recharge of Rs AMOUNT on OPERATOR is done. Thank you, NAME.";
const messyPlan = "  smart   239   monthly   pack  ";
const price = "Rs. 1,24,999.00";
const email = "rohit.verma@gmail.com";
const note = "Screen replacment done, replacment part is original";

console.log(template.replace("NAME", "Rohit"));
console.log(template.replaceAll("NAME", "Rohit"));

const finalMessage = template
    .replaceAll("NAME", "Rohit Verma")
    .replace("AMOUNT", "239")
    .replace("OPERATOR", "Airtel");
console.log("Final message:\n" + finalMessage);
console.log("Template is still:", template);

console.log("Messy plan :", JSON.stringify(messyPlan));
const onePass = messyPlan.trim().replaceAll("  ", " ").replaceAll("  ", " ");
console.log("One pass   :", JSON.stringify(onePass));
console.log("Words joined:", onePass.toUpperCase());

const numericPrice = Number(price.replace("Rs. ", "").replaceAll(",", ""));
console.log("Price as shown:", price);
console.log("As a number   :", numericPrice, "-> " + typeof numericPrice);
console.log("With GST added:", (numericPrice * 1.18).toFixed(2));

const atPos = email.indexOf("@");
const hiddenEmail = email.slice(0, 2) + "*".repeat(atPos - 2) + email.slice(atPos);
console.log("Email hidden  :", hiddenEmail);

const orderId = "000472";
console.log("Before: Order id:", orderId);
console.log("After : Order id:", orderId.padStart(9, "0"));

console.log("With the typo:", note);
console.log("Fixed        :", note.replaceAll("replacment", "replacement"));