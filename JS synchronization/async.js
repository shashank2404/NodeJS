console.log("Asynchronization script loaded.");
import { pbkdf2 } from 'crypto';   
var a = 10;
var b = 20;

// async function that returns a Promise
async function exampleAsyncFunction() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve(a + b); // simulate async operation
    }, 1000);
  });
}
//pasword key derivation function
pbkdf2('password', 'salt', 100000, 64, 'sha512', (err, derivedKey) => {
  if (err) throw err;
  console.log("Derived key:", derivedKey.toString('hex'));
});
async function showData() {
  console.log("⏳ Fetching data...");

  try {
    const result = await exampleAsyncFunction(); // ✅ correct function name
    console.log("✅ Result:", result);
    console.log("🎉 Done!");
  } catch (error) {
    console.error("❌ Error:", error);
  }
}

showData();
