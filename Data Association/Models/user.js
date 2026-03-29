const mongoose = require('mongoose');
const user = require('../../Authorization/models/user');
const e = require('express');

mongoose.connect('mongodb://127.0.0.1:27017/dataAssociationDB');

const userSchema = new mongoose.Schema({
    username: String,
    email: String,
    age: Number,
    posts: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'post'
    }]
});

module.exports = mongoose.model('user', userSchema);