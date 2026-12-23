// Name: Vivek Singh | Program: q15.js (Question 15 - The complete counter slip)
// exactly what the website form sends, all of it text
const formName = "  rohit   verma ";
const formPhone = "+91 98765 43210 ";
const formItems = "Tempered Glass, 99, 2 | Back Cover, 149, 1 | Fast Charger, 449, 1";
const formPaidWith = "";
const formCoupon = "SAVE10";
const formSerial = "472";
const SHOP = "Sharma Mobile Point";
const BRANCH = "KB";
const GST_PERCENT = 18;
const COUPON_PERCENT = 10;
const LOYALTY_LIMIT = 1000;

const cleanNameRaw = formName.trim().replaceAll("  ", " ").replaceAll("  ", " ").toLowerCase();
const nameSpace = cleanNameRaw.indexOf(" ");
const cleanName =
    cleanNameRaw.slice(0, 1).toUpperCase() +
    cleanNameRaw.slice(1, nameSpace + 1) +
    cleanNameRaw.slice(nameSpace + 1, nameSpace + 2).toUpperCase() +
    cleanNameRaw.slice(nameSpace + 2);

const cleanPhone = formPhone.trim().replace("+91", "").replaceAll(" ", "");
const maskedPhone = cleanPhone.slice(0, 2) + "****" + cleanPhone.slice(-4);
const phoneValid = cleanPhone.length === 10 ? "yes" : "no";

const rawItems = formItems.split(" | ");
const item1 = rawItems[0].split(", ");
const item2 = rawItems[1].split(", ");
const item3 = rawItems[2].split(", ");

const amt1 = Number(item1[1]) * Number(item1[2]);
const amt2 = Number(item2[1]) * Number(item2[2]);
const amt3 = Number(item3[1]) * Number(item3[2]);
const itemsTotal = amt1 + amt2 + amt3;

const couponApplied = formCoupon.trim().toUpperCase() === "SAVE10";
const discount = couponApplied ? Number((itemsTotal * COUPON_PERCENT / 100).toFixed(2)) : 0;
const taxable = itemsTotal - discount;
const gst = Number((taxable * GST_PERCENT / 100).toFixed(2));
const payable = Number((taxable + gst).toFixed(2));

const paidWith = formPaidWith.trim() || "Cash";
const tier = payable >= 2000 ? "Gold" : payable >= LOYALTY_LIMIT ? "Silver" : "Bronze";
const freeDelivery = payable >= LOYALTY_LIMIT ? "yes" : "no";
const invoiceNo = `SMP-2026-07-${formSerial.padStart(6, "0")}-${BRANCH}`;

const border = "=".repeat(44);
console.log(border);
console.log(SHOP.toUpperCase());
console.log("Karol Bagh, Delhi");
console.log(`Invoice: ${invoiceNo}`);
console.log(`Customer: ${cleanName}`);
console.log(`Phone : ${maskedPhone}`);
console.log(`valid: ${phoneValid}`);
console.log("ITEM".padEnd(20, " ") + "RATE".padStart(7, " ") + "QTY".padStart(5, " ") + "AMOUNT".padStart(12, " "));
console.log(item1[0].padEnd(20, " ") + item1[1].padStart(7, " ") + item1[2].padStart(5, " ") + amt1.toFixed(2).padStart(12, " "));
console.log(item2[0].padEnd(20, " ") + item2[1].padStart(7, " ") + item2[2].padStart(5, " ") + amt2.toFixed(2).padStart(12, " "));
console.log(item3[0].padEnd(20, " ") + item3[1].padStart(7, " ") + item3[2].padStart(5, " ") + amt3.toFixed(2).padStart(12, " "));
console.log("Items total".padEnd(32, " ") + itemsTotal.toFixed(2).padStart(12, " "));
console.log(`Coupon ${formCoupon} (${COUPON_PERCENT}%)`.padEnd(32, " ") + (`-${discount.toFixed(2)}`).padStart(12, " "));
console.log(`GST ${GST_PERCENT}%`.padEnd(32, " ") + gst.toFixed(2).padStart(12, " "));
console.log("PAYABLE".padEnd(32, " ") + payable.toFixed(2).padStart(12, " "));
console.log(`Paid with: ${paidWith}  Tier: ${tier}  Free delivery: ${freeDelivery}`);

const firstName = cleanName.slice(0, nameSpace);
const smsTemplate = "Dear NAME, your bill of Rs AMOUNT at SHOP is paid. Invoice INVOICE. Thank you.";
const sms = smsTemplate
    .replace("NAME", firstName)
    .replace("AMOUNT", payable.toFixed(2))
    .replace("SHOP", SHOP)
    .replace("INVOICE", invoiceNo);

console.log(`SMS to ${maskedPhone}:`);
console.log(sms);
console.log(`Characters used: ${sms.length} of 160`);
console.log(`Fits in one SMS: ${sms.length <= 160 ? "yes" : "no"}`);