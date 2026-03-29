const express = require('express');
const app = express();  
const Path = require('path');
const user = require('./models/user');
const { name } = require('ejs');
app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(Path.join(__dirname, 'public')));

app.get('/', (req, res) => {
    res.render('index');
});

app.get('/read', async (req, res) => {
    let users = await user.find();
    res.render('read',{users});
});

app.get('/delete/:id', async (req, res) => {
    let userId = await user.findByIdAndDelete(req.params.id);
    res.redirect('/read');
});

app.get('/edit/:id',async(req,res)=>{
    let editUser = await user.findOne({_id:req.params.id});
    res.render('edit',{editUser});
});

app.post('/update/:id',async(req,res)=>{
   let {image,name,email}=req.body;
    let editUser = await user.findOneAndUpdate({_id:req.params.id},{name,email,image},{new:true});
    res.redirect('/read');
});

app.post('/create', async (req, res) => {
    let{ name, email, image }= req.body;
   let createdUser = await user.create({
        name,
        email,
        image
    });
    res.redirect("./read");
});
app.listen(3000);