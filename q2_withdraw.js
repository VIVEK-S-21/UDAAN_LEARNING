function withdraw(balance, amount) {
  try {
    if (amount < 0) {
      throw new Error("Withdrawal amount cannot be negative");
    }
    if (amount > balance) {
      throw new Error("Insufficient funds");
    }
    return balance - amount;
  } finally {
    console.log("Transaction attempt finished");
  }
}

// Demo
function runWithdraw(balance, amount) {
  try {
    const newBalance = withdraw(balance, amount);
    console.log("Success! New balance:", newBalance);
  } catch (err) {
    console.log("Failed:", err.message);
  }
}

runWithdraw(1000, 300);
runWithdraw(500, 800);
runWithdraw(1000, -50);