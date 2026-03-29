const express = require('express');
const app = express();
const userModule = require('./models/user');
const postModule = require('./models/post');
const cookieParser = require('cookie-parser');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const multer = require('multer');
const crypto = require('crypto');
const path = require('path');
const multicongigure = require('./configue/multer')


const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, './public/image/uploads')
  },
  filename: function (req, file, cb) {
    crypto.randomBytes(12, (err, raw) => {
        const fn = raw.toString('hex') + path.extname(file.originalname);
    cb(null,fn);
   });
    
  }
})

const upload = multer({ storage: storage })

app.set('view engine', 'ejs');
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname,'public')));
app.use(cookieParser());


app.get('/', (req, res) => {
    res.render('index');
});

app.get('/upload/profile', (req, res) => {
    res.render('test');
});



app.post('/upload',isloggedin ,multicongigure.single('image'),async (req, res) => {
    let user = await userModule.findOne({email:req.user.email});
    user.profile = req.file.filename
    await user.save()
    res.redirect("/profile")
});

app.post('/register', async (req, res) => {
    let { username, name, email, password, age } = req.body;
    let user = await userModule.findOne({ email })

    if (user) {
        return res.status(400).send("User already exists");
    }
    bcrypt.genSalt(10, (err, salt) => {
        bcrypt.hash(password, salt, async (err, hash) => {
            let newuser = await userModule.create({
                username,
                name,
                email,
                password: hash,
                age
            })
            let token = jwt.sign({ email: email, userId: newuser._id }, 'secret_key');
            res.cookie("token", token);
            res.send("User registered successfully");
        })

    });
});

app.get('/login', async (req, res) => {
    res.render('login');

});

app.get('/profile', isloggedin,async (req, res) => {
    let user = await userModule.findOne({ email: req.user.email }).populate('posts'); 
    
    res.render('profile', {user});
})

app.get('/like/:id', isloggedin,async (req, res) => {
    let post = await postModule.findOne({ _id:req.params.id }).populate('user'); 
    if(post.likes.indexOf(req.user.userId)=== -1){
        post.likes.push(req.user.userId);
    }
    else{
        post.likes.splice(post.likes.indexOf(req.user.userId),1);
    }
    await post.save();
    res.redirect('/profile');
})

app.get('/edit/:id', isloggedin,async (req, res) => {
    let post = await postModule.findOne({ _id:req.params.id }).populate('user'); 
    res.render('edit',{post});
})

app.post('/update/:id', isloggedin,async (req, res) => {
    let post = await postModule.findOneAndUpdate({ _id:req.params.id },{content:req.body.content}); 
    res.redirect('/profile');
})

app.post('/post', isloggedin,async (req, res) => {
    let user = await userModule.findOne({ email: req.user.email }); 
    let {content} = req.body;
    let post = await postModule.create({
        user: user._id,
        content,
    })

    user.posts.push(post._id);
    await user.save();
    res.redirect('/profile');
})

app.post('/login', async (req, res) => {
    let { email, password } = req.body;
    let user = await userModule.findOne({ email })

    if (!user) {
        return res.status(400).send("something went wrong");
    }
    bcrypt.compare(password, user.password, (err, result) => {
        if (result) {
           
            let token = jwt.sign({ email: email, userId: user._id }, 'secret_key');
            res.cookie("token", token);
             res.status(200).redirect("/profile");
        }
        else {
            res.redirect('/login');
        }
    });
});

function isloggedin(req, res, next) {
  let token =   req.cookies.token 
    if (!token)
        return res.send("You must be logged in");

    else {
        let data = jwt.verify(req.cookies.token, 'secret_key');
        req.user = data;
         next();
    }
   
}

app.get("/logout", (req, res) => {
    res.clearCookie("token");
    res.redirect('/login');
});




app.listen(3000);