function safeParse(text) {
  try {
    return JSON.parse(text);
  } catch (err) {
    console.error("Invalid JSON:", err.message);
    return null;
  }
}

// Demo
const valid = safeParse('{"name":"Aman","age":22}');
if (valid !== null) {
  console.log("Parsed successfully:", valid);
}

safeParse('{"name":"Aman","age":22,}');