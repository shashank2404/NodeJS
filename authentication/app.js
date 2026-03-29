const express  = require('express');
const app = express();
const cookieParser = require('cookie-parser');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
app.use(cookieParser());

app.get('/', (req, res) => {
    res.cookie('token','12345')
    res.send('Hello, World!');
});
app.get('/read-cookie', (req, res) => {
    console.log(req.cookies);
    res.send(req.cookies);
});
// bcrypt example
app.get('/hash', async (req, res) => {
    bcrypt.genSalt(10, function(err, salt) {
    bcrypt.hash("polololo", salt, function(err, hash) {
        // Store hash in your password DB.
        console.log(hash);
    });
})});
//jwt example
app.get('/jwt',function (req,res){
   let token =jwt.sign({email:"test@example.com"},"secret");
   res.cookie('token',token);
    res.send('JWT token set in cookie');
});

app.get('/read',function (req,res){
    let data = jwt.verify(req.cookies.token,"secret");
    console.log(data);
    res.send(data);
});

app.get('/compare', async (req, res) => {
    bcrypt.compare("polololo","$2b$10$NLsM5UAWzz27ejVwX5NeCuIB7JKnKNJ6EjaBFcZW.q9rOJMYxiYYy", function(err, result) {
        console.log(result);
    });
});
app.listen(3000);