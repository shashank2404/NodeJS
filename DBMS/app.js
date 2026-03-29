const express = require('express');
const app = express();
const userModel = require('./userModel');

app.get('/', (req, res) => {
    res.send('Hello, World!');
});

app.get('/create',async (req,res)=>{
    let createdUser = await userModel.create({
        name: "John Doe",
        username: "johndoe",
        email: "johndoe@example.com"
})
    res.send(createdUser);
});

app.get('/update', async (req, res) => {
    let updatedUser = await userModel.findOneAndUpdate(
        { name: "John Doe" },          // filter
        { name: "John Wick" },         // update
        { new: true }                  // return updated doc
    );

    res.send(updatedUser);
});

app.get('/read',async(req,res)=>{
    let readData = await userModel.find();
    res.send(readData);
})

app.get('/delete',async(req,res)=>{
    let deleteData = await userModel.findOneAndDelete({name:"John Wick"});
    res.send(deleteData);
})

app.listen(3000);