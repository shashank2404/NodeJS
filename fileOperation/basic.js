const fs = require('fs');

// fs.copyFile('sad.text',"./copy/copy.text",function(err){
//     if(err){
//         console.log("error");
//     }
//     else{
//         console.log("file written successfully");
//     }
// })
fs.unlink('sad.text',function(err){
    if(err){
        console.log("error");
    }
    else{
        console.log("file written successfully");
    }
})