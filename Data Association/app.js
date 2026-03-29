const express = require('express');
const app = express();
const userModel = require('./Models/user');
const postModel = require('./Models/post');

app.get('/', (req, res) => {
    res.send('Welcome to the Data Association Service');
});

app.get('/create',async (req, res) => {
    let user = await userModel.create({
        username: 'john_doe',
        email: "john@example.com",
        age : 30
    })
    res.send(user);
});

app.get('/post/create', async (req, res)=>{
   let post = await postModel.create({
        postData: "This is a sample post",
        user: "6970904632a8f11442d53ade"
    })

    let user = await userModel.findById({"_id": "6970904632a8f11442d53ade"});
    user.posts.push(post._id);
    await user.save();

    res.send({post, user});
})

app.listen(3000);