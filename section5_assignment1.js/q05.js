// Name: Vivek Singh | Program: q05.js (Question 5 - Assignment shortcuts and comparisons)
let runningTotal = 0;
let note = "Bill";
const paid = "1200";
const due = 1200;

console.log("Start of the day        :", runningTotal);
runningTotal += 995; // Long form: runningTotal = runningTotal + 995
console.log("After the accessory bill:", runningTotal);
runningTotal += 239;
console.log("After a recharge        :", runningTotal);
runningTotal -= 150;
console.log("After a return of 150   :", runningTotal);
runningTotal *= 2;
console.log("Doubled in the evening   :", runningTotal);
runningTotal /= 4;
console.log("One quarter of that     :", runningTotal);
runningTotal %= 500;
console.log("Remainder over 500      :", runningTotal);

note += " for";
note += " Rohit";
console.log("+= works on strings too:", note);

console.log('paid is the string "1200" and due is the number 1200');
// == performs type coercion before comparing; === requires identical types as well
console.log("paid == due ", paid == due, " <- == converts the types first");
console.log("paid === due", paid === due, " <- checks the type as well");
console.log("paid != due ", paid != due);
console.log("paid !== due", paid !== due);
console.log("Always use ===");

console.log("Look what == allows:");
console.log("0 == 0        ", 0 == 0);
console.log("'0' == 0      ", "0" == 0);
console.log("'' == '0'     ", "" == "0");
console.log("false == 0    ", false == 0);
console.log("null == 0     ", null == 0);

console.log("Greater and smaller");
console.log("1200 > 999    ", 1200 > 999);
console.log("1200 >= 1200  ", 1200 >= 1200);
console.log("239 < 199     ", 239 < 199);
// Strings compare lexicographically by UTF-16 code units; uppercase letters precede lowercase
console.log("'apple' < 'banana'", "apple" < "banana", "<- strings compare letter by letter");
console.log("'Z' < 'a'         ", "Z" < "a", "<- capitals come first in the character table");