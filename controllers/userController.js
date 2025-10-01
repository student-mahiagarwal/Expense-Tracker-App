//login callback
const User = require("../models/userModel");
const logincontroller = async (req, res) => {
    try{
        const {email, password } = req.body;
        const user = await User.findOne({ email, password });
        if(!user) {
            return res.status(404).send("User Not Found");
        } 
        res.status(200).json({
            success: true,
            user,
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            error,
        });
    }
};

//register callback
const registercontroller = async (req, res) => {
    try{
        console.log("here ")
        const newUser = new User(req.body);
        await newUser.save();
        res.status(201).json({
            success: true,
            newUser,
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            error,
        });
    }
};

module.exports = { logincontroller, registercontroller};



