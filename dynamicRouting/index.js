const express = require('express');
const app = express();
const path = require('path');
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
app.set('view engine', 'ejs');

app.get('/about', (req, res) => {
    res.render('index');
});
//dynamic routing
app.get('/about/:username', (req, res) => {
    res.send(`Welcome to the about page, ${req.params.username} `);
});

app.listen(4000, function() {
    console.log('Server is running on http://localhost:4000'); }
);