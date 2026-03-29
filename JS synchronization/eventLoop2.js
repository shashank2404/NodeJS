const fs = require('fs');

console.log('Start');

const a = 100;

// ✅ setImmediate doesn’t take delay (5000 is invalid)
setImmediate(() => {
  console.log('setImmediate callback');
});

// ✅ Promise.resolve should be followed by .then(), not .resolve(callback)
Promise.resolve().then(() => {
  console.log('Promise resolved');
});

fs.readFile(__filename, 'utf8', (err, data) => {
  console.log('File read completed');
});

setTimeout(() => {
  console.log('Timeout finished');
}, 0);

process.nextTick(() => {
  console.log('Next tick callback');
});

function printA() {
  console.log('Value of a:', a);
}

printA();
console.log('End');

// Expected output order demonstration of event loop

// Start
// Value of a: 100
// End
// Next tick callback
// Promise resolved
// Timeout finished
// setImmediate callback
// File read completed