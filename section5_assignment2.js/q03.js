// Name: Vivek Singh - Question 3: The service counter menu
const serviceCode = "REP";
const paymentMode = "UPI";
const day = 6; // 0 is Sunday
const repairType = "screen";
const codeAsNumber = 5;

switch (serviceCode) {
  case "REC":
    console.log("Recharge counter");
    break;
  case "REP":
    console.log("Repair counter, write a job card");
    break;
  case "ACC":
    console.log("Accessories counter");
    break;
  case "SIM":
    console.log("SIM replacement counter");
    break;
  default:
    console.log("General enquiry counter");
}

switch (codeAsNumber) {
  case "5": // Does not match because switch uses strict equality (===)
    console.log("Matched string '5'");
    break;
  case 5:
    console.log("switch compares with === so only this one matches");
    break;
  default:
    console.log("No match");
}

switch (paymentMode) {
  case "CASH":
  case "UPI": // Intentional grouping
    console.log("No extra charge on UPI");
    break;
  case "CREDIT":
  case "DEBIT":
    console.log("Standard card surcharge applies");
    break;
  default:
    console.log("Verify payment mode");
}

console.log("What happens without break:");
switch ("SIM") {
  case "SIM":
    console.log("SIM block ran"); // No break -> falls through
  case "REP":
    console.log("and it fell into the REP block as well");
    break;
  default:
    console.log("Default");
}

switch (true) {
  case day === 0:
    console.log("Sunday closed");
    break;
  case day === 6:
    console.log("Saturday, extra staff on duty");
    break;
  default:
    console.log("Normal weekday");
}

let repairCost = 0;
switch (repairType) {
  case "screen":
    repairCost = 2400;
    break;
  case "battery":
    repairCost = 1400;
    break;
  default:
    repairCost = 500;
}
console.log(`Repair: ${repairType} costs ${repairCost}`);
console.log(`With GST: ${(repairCost * 1.18).toFixed(2)}`);