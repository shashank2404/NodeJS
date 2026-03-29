const fs = require('fs');
const crypto = require('crypto');

process.env.UV_THREADPOOL_SIZE = 1;

crypto.pbkdf2('password', 'salt', 100000, 64, 'sha512', (err, derivedKey) => {
    console.log(" 1 defined crypto - pbkdf2");
});
crypto.pbkdf2('password', 'salt', 100000, 64, 'sha512', (err, derivedKey) => {
    console.log(" 2 defined crypto - pbkdf2");
});
crypto.pbkdf2('password', 'salt', 100000, 64, 'sha512', (err, derivedKey) => {
    console.log(" 3 defined crypto - pbkdf2");
});
crypto.pbkdf2('password', 'salt', 100000, 64, 'sha512', (err, derivedKey) => {
    console.log(" 4 defined crypto - pbkdf2");
});
crypto.pbkdf2('password', 'salt', 100000, 64, 'sha512', (err, derivedKey) => {
    console.log(" 5 defined crypto - pbkdf2");
});