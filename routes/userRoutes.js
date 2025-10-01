const express  = require('express');
const { logincontroller, registercontroller } = require('../controllers/userController');
  

//router object
const router = express.Router()

//routers
// POST|| LOGIN
router.post('/login', logincontroller)
router.get("/random", ()=> {
    res.send("hello world");
})

// POST|| REGISTER
router.post('/register', registercontroller)


module.exports = router