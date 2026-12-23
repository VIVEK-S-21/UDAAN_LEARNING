// Name: Vivek Singh - Question 8: Functions that bend to fit
const cart = [99, 149, 449, 1200];
const morning = [845, 990];
const evening = [449, 1200];
const baseOffer = { discount: 10, freeDelivery: false };

function finalBill(amount, gstPercent = 18, deliveryFee = 30, freeAbove = 1000) {
  const gst = gstPercent === null ? 0 : (amount * gstPercent) / 100;
  const delivery = amount >= freeAbove ? 0 : deliveryFee;
  return { amount, gst, delivery, total: amount + gst + delivery };
}

console.log("Default rules:", finalBill(800));
console.log("Big bill:", finalBill(1500));
console.log("Repair GST 12%:", finalBill(800, 12));
console.log("No delivery fee:", finalBill(800, 18, 0));
console.log("Skip the middle:", finalBill(800, undefined, 50));
// null is an explicit value, so default parameters do not replace it
const nullGstBill = finalBill(800, null);
console.log(`null is not missing: ${nullGstBill.gst} <- 0 percent GST, not 18`);

function billTotal(customer, ...amounts) {
  let sum = 0;
  for (const amt of amounts) sum += amt;
  console.log(`${customer} bought ${amounts.length} items for ${sum}`);
  return sum;
}

billTotal("Rohit", 99, 149, 449);
billTotal("Meena", 239);
billTotal("Salim");
billTotal("Anjali", ...cart);

console.log("Math.max needs separate arguments:", Math.max(...cart));

const wholeDay = [...morning, ...evening];
const withNewSale = [...wholeDay, 2400];
console.log("Whole day:", wholeDay);
console.log("With a new sale:", withNewSale);
console.log("Original is safe:", wholeDay);

const festivalOffer = { ...baseOffer, discount: 25, gift: "screen guard" };
console.log("Base offer:", baseOffer);
console.log("Festival offer:", festivalOffer);

const { total: bigTotal, gst: bigGst } = finalBill(1500);
console.log("Pulled out of the bill: total", bigTotal, "gst", bigGst);

const [first, second, ...others] = wholeDay;
console.log("First:", first, "Second:", second, "Rest:", others);

function describeSale({ item, rate, qty = 1 }) {
  console.log(`${qty} x ${item} at ${rate} = ${qty * rate}`);
}

describeSale({ item: "Back Cover", rate: 149, qty: 3 });
describeSale({ item: "Charger", rate: 449 });