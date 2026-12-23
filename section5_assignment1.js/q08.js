// Name: Vivek Singh | Program: q08.js (Question 8 - Looking inside a string)
const customer = "Rohit Verma";
const plan = "Smart 239";

console.log("Customer name   :", customer);
console.log("Number of letters :", customer.length);
console.log("First character :", customer[0]);
console.log("Fifth character :", customer[4]);
console.log("Last character  :", customer[customer.length - 1]);

console.log("charAt(0) :", customer.charAt(0));
console.log("charAt(6) :", customer.charAt(6));
// Negative indices in at() count backward from the end of the string
console.log("at(-1)    :", customer.at(-1), "<- counting from the end");
console.log("at(-5)    :", customer.at(-5));

// Out-of-range bracket indexing returns undefined; charAt() returns ""
console.log("Out of range with []:", customer[50]);
console.log("Out of range with charAt:", customer.charAt(50));

const spaceIndex = customer.indexOf(" ");
console.log("The space sits at position", spaceIndex);
console.log("Letters before the space :", spaceIndex);
console.log("Letters after the space  :", customer.length - spaceIndex - 1);

const code = customer.charCodeAt(0);
console.log("charCodeAt(0) of 'R':", code);
console.log("String.fromCharCode(" + code + "):", String.fromCharCode(code));

customer[0] = "M"; // Ignored in non-strict mode because strings are immutable
console.log("After trying customer[0] = 'M':", customer, "<- nothing happened");
const renamed = "M" + customer.slice(1);
console.log("The right way, build a new one:", renamed);
console.log("The original is still           :", customer);

console.log("With +      :", customer + " has " + plan);
console.log("With concat :", customer.concat(" has ", plan));
const divider = "-".repeat(30);
console.log("Repeated    :", divider);
console.log("Empty string length:", "".length);