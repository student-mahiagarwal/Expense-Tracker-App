const express = require("express");
const {
    addTransection ,
    getAllTransection
} = require("../controllers/transectionCtrl");

   
 
//router object
const router = express.Router();

//routers
// POST || LOGIN USER
router.post("/add-transection", addTransection);

//POST || REGISTER USER
router.post("/get-transection", getAllTransection);

module.exports = router;