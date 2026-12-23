// Name: Vivek Singh - Question 9: Scope, closures and functions passed as arguments
const SHOP = "Sharma Mobile Point"; // Global scope
const prices = [99, 149, 449];

function showScope(counterCode) {
  const localNote = `opened ${counterCode} at ${SHOP}`;
  console.log(`Vikas ${localNote}`);
}
showScope("C-01");
// console.log(localNote); // ReferenceError: localNote is not defined

function makeReceiptPrinter(shopName) {
  let count = 0;
  return function () {
    count++;
    console.log(shopName);
    console.log(`Bill ${String(count).padStart(3, "0")}`);
  };
}

const printReceipt = makeReceiptPrinter(SHOP);
printReceipt();
printReceipt();

function makeBillNumberGenerator(prefix) {
  let seq = 0;
  return () => `${prefix}-${String(++seq).padStart(4, "0")}`;
}

const nextRec = makeBillNumberGenerator("REC");
const nextRep = makeBillNumberGenerator("REP");
console.log(nextRec());
console.log(nextRec());
console.log(nextRec());
console.log(`${nextRep()} <- a separate counter of its own`);
console.log(nextRec());

function openTill(opening) {
  let cash = opening; // Private state enclosed by returned methods
  return {
    add: (amount) => {
      cash += amount;
      return cash;
    },
    remove: (amount) => {
      cash -= amount;
      return cash;
    },
    balance: () => cash,
  };
}

const till = openTill(2000);
console.log("Opening:", till.balance());
console.log("After sale:", till.add(845));
console.log("After change:", till.remove(155));
console.log("Cash now:", till.balance());
console.log("Can it be changed from outside? till.cash is undefined", till.cash);

const applyToAll = (values, action) => values.map(action);
console.log("With GST:", applyToAll(prices, (p) => Number((p * 1.18).toFixed(2))));
console.log("As labels:", applyToAll(prices, (p) => `Rs ${p}`));
console.log("Doubled:", applyToAll(prices, (p) => p * 2));

const makeDiscounter = (percent) => (amount) => amount * (1 - percent / 100);
const tenPercentOff = makeDiscounter(10);
const festivalOff = makeDiscounter(25);
console.log("10% off 1000:", tenPercentOff(1000));
console.log("Festival off 1000:", festivalOff(1000));