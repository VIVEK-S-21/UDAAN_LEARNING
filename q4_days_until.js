function daysUntil(dateString) {
  const now = new Date();
  const target = new Date(dateString);

  // Normalize both to start of day (UTC) so partial-day drift doesn't skew whole-day counts
  const todayUtc = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
  const targetUtc = Date.UTC(target.getUTCFullYear(), target.getUTCMonth(), target.getUTCDate());

  const msPerDay = 1000 * 60 * 60 * 24;
  return Math.ceil((targetUtc - todayUtc) / msPerDay);
}

// Demo
console.log("Days until New Year 2027:", daysUntil("2027-01-01"));