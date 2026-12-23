// Name: Vivek Singh | Program: q07.js (Question 7 - The receipt, written with template literals)
const shopName = "Sharma Mobile Point";
const customerName = "Rohit Verma";
const itemsTotal = 995;
const gstPercent = 18;
const discountPercent = 10;

console.log("Customer: " + customerName + ", total: " + itemsTotal);
console.log(`Customer: ${customerName}, total: ${itemsTotal}`);

const gst = itemsTotal * gstPercent / 100;
const discount = itemsTotal * discountPercent / 100;
const payable = itemsTotal + gst - discount;

console.log(`GST is ${gst} and the discount is ${discount}`);
console.log(`Payable comes to ${payable.toFixed(2)} rupees`);
console.log(`Half of it is ${(payable / 2).toFixed(2)}`);
console.log(`Bill above 1000? ${payable > 1000 ? "yes" : "no"}`);
console.log(`Shop name in capitals: ${shopName.toUpperCase()}`);

const offerLine = `Offer: flat ${discountPercent}% off applied`;
const border = "=".repeat(24);
const receipt = `${border}
${shopName}
Karol Bagh, Delhi
Customer: ${customerName}
${border}
Items    : ${itemsTotal.toFixed(2)}
GST 18%  : ${gst.toFixed(2)}
Discount : -${discount.toFixed(2)}
${border}
Payable  : ${payable.toFixed(2)}
${border}
Thank you, visit again
${offerLine}`;

console.log(receipt);
console.log(`He said "keep the change" and she said 'thank you'`);