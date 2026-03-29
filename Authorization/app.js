const express = require('express'); 
const app = express();
const Path = require('path');
const user = require('./models/user');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');


app.set('view engine', 'ejs');
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(Path.join(__dirname, 'public')));

app.get('/', (req, res) => {
    res.render('index');
});

app.post('/create', (req, res) => {
    let { username, email, password, age } = req.body;

    bcrypt.genSalt(10, (err, salt) => {
        bcrypt.hash(password, salt, async (err, hash) => {

            let createdUser = await user.create({
                username,
                email,
                password: hash,
                age
            });

            let token = jwt.sign({email: createdUser.email}, "shhhhhhhhhhhh");

            res.cookie("token", token);
            res.send(createdUser);
        });
    });
});

app.get('/login', (req, res) => {
    res.render('login');
});

app.post('/login', async(req,res)=>{
    let userdata = await user.findOne({email: req.body.email});
    if(!userdata) return res.send('something went wrong');

    bcrypt.compare(req.body.password, userdata.password, (err, result)=>{
        if(result) {
            res.send('logged in successfully');
        }
        else{
            res.send('invalid credentials');
        }
    });

});

app.get('/logout',(req,res)=>{
    res.clearCookie('token');
    res.redirect('/');
});

app.listen(3000);