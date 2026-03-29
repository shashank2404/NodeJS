const { name } = require('ejs');
const multer = require('multer');
const crypto = require('crypto');
const path = require('path')
//disk storage
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.join(__dirname, '../public/image/uploads'))
  },
  filename: function (req, file, cb) {
    crypto.randomBytes(12,function(err,raw){
        const fn = raw.toString("hex") + path.extname(file.originalname);
        cb(null,fn)
    })
    
  }
})

//export upload variable
const upload = multer({ storage: storage })

module.exports = upload