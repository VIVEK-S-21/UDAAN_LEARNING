// Name: Vivek Singh | Program: q03.js (Question 3 - Everything the form sends is text)
// These four came from the website form, so all of them are strings
const formAmount = "239";
const formQuantity = "3";
const formDiscount = "12.5%";
const formOffer = "";

console.log("From the form:", formAmount, formQuantity, formDiscount);
console.log("Their types :", typeof formAmount, typeof formQuantity, typeof formDiscount);

// + concatenates strings; -, *, / coerce operands to numbers first
console.log("formAmount + formQuantity =", formAmount + formQuantity, "<- joined, not added");
console.log("formAmount - formQuantity =", formAmount - formQuantity);
console.log("formAmount * formQuantity =", formAmount * formQuantity);
console.log("formAmount / formQuantity =", (formAmount / formQuantity).toFixed(2));

const amountNum = Number(formAmount);
const qtyNum = parseInt(formQuantity, 10);
const discountNum = parseFloat(formDiscount);
const total = amountNum * qtyNum;
console.log("After conversion:", amountNum + qtyNum, "and the types are", typeof amountNum, typeof qtyNum, typeof discountNum);

console.log("Number('12.5%') would give NaN but parseFloat gives", parseFloat("12.5%"));
console.log("parseInt('49 rupees') =", parseInt("49 rupees", 10));
console.log("Number('') =", Number(""), "and Number(' 50') =", Number(" 50"));
console.log("Number(true) =", Number(true), "Number(false) =", Number(false));

console.log("String(total) =", String(total), "-> " + typeof String(total));
console.log("total.toString() =", total.toString(), "-> " + typeof total.toString());
console.log("total + '' =", total + "", "-> " + typeof (total + ""));
console.log("total.toFixed(2) =", total.toFixed(2));

console.log("The six falsy values:");
console.log("Boolean('')       ", Boolean(""));
console.log("Boolean(0)        ", Boolean(0));
console.log("Boolean(null)     ", Boolean(null));
console.log("Boolean(undefined)", Boolean(undefined));
console.log("Boolean(NaN)      ", Boolean(NaN));
console.log("Boolean(false)    ", Boolean(false));

console.log("Everything else is truthy, for example Boolean('0') is", Boolean("0"));
console.log("The offer field was empty, so it is treated as", Boolean(formOffer));