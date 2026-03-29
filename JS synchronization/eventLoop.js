const fs = require('fs');
const a =7;
console.log('Start of script');
setImmediate(() => {
    console.log('Timeout 1 finished');
},5000);

fs.readFile(__filename, 'utf8', (err, data) => {
    console.log('File read finished');});

setTimeout(() => {
    console.log('Timeout 2 finished');
},0);

function printA(){
    console.log('Value of a:', a);
}
printA();
console.log('End of script');

//output order demonstration of event loop

// Start of script
// Value of a: 7
// End of script
// Timeout 2 finished
// Timeout 1 finished
// File read finished