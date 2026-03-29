

// verify the enviroment
if(typeof window !== "undefined"){
    console.log("Browser Enviroment");
    console.log("globalObject is : window");
}
else if(typeof global !== "undefined"){
    console.log("Nodejs Enviroment");
    console.log("globalObject is : global");
}

console.log("Universal Environment : ", globalThis); // global object

// test global variables
var a = 10;
let b = 20;
const c = 30;

console.log("/n Accessing varibales through GlobalObject : "); // 10

if(typeof window !== "undefined"){
    console.log("a : ", window.a);
    console.log("b : ", window.b); // undefined
    console.log("c : ", window.c); // undefined
}
else {
console.log("a : ", global.a);
    console.log("b : ", global.b);
    console.log("c: ",global.c);
}
// 🌎 4. Using globalThis (works in both environments)
console.log("/n using GglobalThis")
console.log(globalThis.Math == Math);
console.log(globalThis.setTimeout=== setTimeout);
console.log(globalThis.setInterval=== setInterval);

// 🧹 5. Adding custom properties to global object
globalThis.customValue = "hello im shashank";
console.log("custom globalObject is : ",globalThis.customElements);
