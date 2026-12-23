// Name: Vivek Singh | Program: q13.js (Question 13 - Breaking a line apart and putting it back)
const record = "Rohit Verma | 9876543210 | Airtel | 239 | 28 days";
const csvLine = "Screen Guard, 99, 2";
const tags = "recharge  repair  accessories";
const word = "Airtel";
const check = "level";

console.log("Record:", record);
const fields = record.split(" | ");
console.log("Pieces:", fields);
console.log("How many fields:", fields.length);
console.log("Name    :", fields[0]);
console.log("Phone   :", fields[1]);
console.log("Operator:", fields[2]);
const amountNum = Number(fields[3]);
console.log("Amount  :", amountNum, "-> " + typeof amountNum);
console.log("Validity:", fields[4]);

// Second argument caps the returned array length at 2
console.log("Only the first two fields:", record.split(" | ", 2));

const nameParts = fields[0].split(" ");
console.log("Name parts:", nameParts);
console.log("Initials  :", nameParts[0][0] + nameParts[1][0]);

const digits = fields[1].split("");
console.log("Every digit of the phone:", digits);
console.log("Digit count:", digits.length);

console.log("Joined with a comma  :", fields.join(", "));
console.log("Joined with a dash   :", fields.join(" - "));
console.log("Joined with nothing  :", fields.join(""));
console.log("Phone with spaces    :", digits.join(" "));

const csvParts = csvLine.split(", ");
const rate = Number(csvParts[1]);
const qty = Number(csvParts[2]);
console.log("CSV line:", csvLine);
console.log(`${csvParts[0]} x ${qty} at ${rate} = ${rate * qty}`);

console.log("Tags as typed:", JSON.stringify(tags));
const splitTags = tags.split(" ");
console.log("Split on space:", splitTags);
const cleanedTags = [splitTags[0], splitTags[2], splitTags[4]];
console.log("Cleaned       :", cleanedTags.join(", "));

console.log("Reversed:", word.split("").reverse().join(""));
console.log("Is 'level' the same backwards?", check === check.split("").reverse().join(""));