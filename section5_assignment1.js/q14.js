// Name: Vivek Singh | Program: q14.js (Question 14 - Quotes, slashes and line breaks)
const single = 'Sharma Mobile Point';
const double = "Sharma Mobile Point";
const backtick = `Sharma Mobile Point`;

console.log(single === double, double === backtick);
console.log("He said 'no warranty' on water damage");
console.log('He said "no warranty" on water damage');
console.log(`He said "no warranty" and 'no exchange'`);

console.log("Line one\nLine two\nLine three");
console.log("Item\tRate\tQty\nCover\t149\t2\nGlass\t99\t1");

const winPath = "C:\\bills\\july\\invoice.txt";
console.log("File saved to " + winPath);
console.log("Raw form:", String.raw`C:\bills\july\invoice.txt`);

const terms = "1. Warranty covers manufacturing defects only.\n" +
    "2. Water damage is not covered.\n" +
    "3. Bill must be produced for any claim.";
const termsTemplate = `1. Warranty covers manufacturing defects only.
2. Water damage is not covered.
3. Bill must be produced for any claim.`;
console.log(terms);
console.log("Same result with backticks?", terms === termsTemplate);

console.log("'Airtel' === 'airtel'        :", "Airtel" === "airtel");
console.log("Compared after toLowerCase() :", "Airtel".toLowerCase() === "airtel".toLowerCase());
// Negative: first precedes second; positive: first follows second; zero: equal order
console.log("localeCompare('Airtel', 'Jio'):", "Airtel".localeCompare("Jio"));
console.log("localeCompare('Jio', 'Airtel'):", "Jio".localeCompare("Airtel"));
console.log("localeCompare('Jio', 'Jio')   :", "Jio".localeCompare("Jio"));

const rupee = "\u20B9";
console.log("A rupee sign from its code:", rupee);
console.log("Price with the sign         :", rupee + (995).toFixed(2));
console.log("Length of \\n is " + "\n".length + " character, not two");