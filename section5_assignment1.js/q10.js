// Name: Vivek Singh | Program: q10.js (Question 10 - Searching inside the message)
const sms = "Recharge of Rs 239 on Airtel 9876543210 is successful. Validity 28 days. Recharge again before 24 Aug.";
const email = "rohit.verma@gmail.com";

console.log("Message length:", sms.length);
console.log("indexOf('Recharge')     :", sms.indexOf("Recharge"));
console.log("lastIndexOf('Recharge') :", sms.lastIndexOf("Recharge"));
// -1 indicates the substring was not found
console.log("indexOf('Jio')          :", sms.indexOf("Jio"), "<- -1 means not found");
// Second argument specifies the starting index for the search
console.log("indexOf('a', 10)        :", sms.indexOf("a", 10), "<- start searching from position 10");

console.log("includes('Airtel')      :", sms.includes("Airtel"));
console.log("includes('failed')      :", sms.includes("failed"));
console.log("startsWith('Recharge')  :", sms.startsWith("Recharge"));
console.log("endsWith('Aug.')        :", sms.endsWith("Aug."));
console.log("startsWith('239', 15)   :", sms.startsWith("239", 15));

console.log("Old style check:", sms.indexOf("Airtel") !== -1);
console.log("New style check:", sms.includes("Airtel"));

const atIndex = email.indexOf("@");
const lastAtIndex = email.lastIndexOf("@");
const lastDotIndex = email.lastIndexOf(".");
const hasOneAt = atIndex !== -1 && atIndex === lastAtIndex;
const dotAfterAt = lastDotIndex > atIndex;
const username = email.slice(0, atIndex);
const domain = email.slice(atIndex + 1);
const looksValid = hasOneAt && dotAfterAt && domain.includes(".");

console.log("Email         :", email);
console.log("@ is at       :", atIndex);
console.log("Last dot is at:", lastDotIndex);
console.log("Has one @     :", hasOneAt);
console.log("Dot after @   :", dotAfterAt);
console.log("Username part :", username);
console.log("Domain part   :", domain);
console.log("Looks valid   :", looksValid);

console.log("'Recharge' appears " + (sms.split("Recharge").length - 1) + " times in the message");
console.log("Spaces in the message:", sms.split(" ").length - 1);