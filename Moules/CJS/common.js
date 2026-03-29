console.log("Now let learn about modules");
 const calculateadd = require("./add.js");
 const calculatemul = require("./multiply.js")
 var a= 10 ;
 var b = 20 ;

console.log("Addition result:", calculateadd(5, 10));
console.log("Multiply result:", calculatemul(5, 10));

console.log("datajson execution : ")
const  data = require("../CJS/data.json")
console.log(JSON.stringify(data))