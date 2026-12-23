function tempStats(temps) {
  if (!Array.isArray(temps) || temps.length === 0) {
    throw new Error("temps must be a non-empty array");
  }

  const highest = Math.max(...temps);
  const lowest = Math.min(...temps);
  const sum = temps.reduce((acc, val) => acc + val, 0);
  const average = Math.round((sum / temps.length) * 10) / 10;

  return { highest, lowest, average };
}

// Demo
const stats = tempStats([35, 22, 30, 29, 30]);
console.log("Stats:", stats);