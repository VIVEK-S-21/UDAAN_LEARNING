const fs = require("fs");

function saveAndAnalyze(filename, text) {
  try {
    fs.writeFileSync(filename, text, "utf-8");
    const content = fs.readFileSync(filename, "utf-8");

    const lines = content.split(/\r?\n/);
    const words = content.trim().length === 0 ? [] : content.trim().split(/\s+/);

    console.log(`File saved: ${filename}`);
    console.log(`Line count: ${lines.length}`);
    console.log(`Word count: ${words.length}`);
  } catch (err) {
    console.log("Something went wrong:", err.message);
  }
}

// Demo
const sampleText = [
  "Node.js handles files well",
  "try catch prevents crashes",
  "Keep practicing daily",
].join("\n");

saveAndAnalyze("notes.txt", sampleText);
saveAndAnalyze("/no/such/folder/x.txt", sampleText);