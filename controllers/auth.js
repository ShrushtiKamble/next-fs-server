// exports.time=(req,res)=>{
//     res.json({
//         Date : new Date().toDateString(),
//     });
// };

// exports.about=(req,res)=>{
//     res.json({
//         Data : "This page contains data of about.. ",
//     });
// };
const {hashPassword,comparePassword}=require('../helpers/auth');
const User = require('../models/user');
const validator = require("email-validator");
const jwt= require("jsonwebtoken");


exports.register= async (req,res) =>
{
    try {
        // console.log(req.body);
//destructure req.body
const {name, email , password} = req.body;
//validation
if(!name || name.trim()===''){
    return res.status(400).json({error: "name is required"});
}

if(!validator.validate(email)){
    return res.status(400).json({error: "valid email is required"});
}

if(!password){
    return res.status(400).json({error: "password is required"});
}

if(password.length < 6){
    return res.status(400).json({error: "password should be at least 6 characters"});
}

//if user exists
const existingUser= await User.findOne({email});
if(existingUser) return res.status(400).json({error: "email is already taken"}); 
//hash
const hashedPassword = await hashPassword(password);
//create and save user
const user=  await new User({
    name , 
    email ,
    password: hashedPassword
}).save();

//create jwt
const token= jwt.sign({_id : user._id},process.env.JWT_SECRET , {expiresIn: "1d",});
user.password= undefined ;
res.json({user,token});
    }
    catch(err){
        console.log(err);
        return  res.status(400).json({error: "Something went wrong "}); 
    }


}

exports.login = async (req,res) =>
{
    try{
        const {email, password} = req.body;
        //find user by email
        const user= await User.findOne({email});
        if(!user){
            return res.status(400).json({error: "You are not registered yet..!"});
        }
        //compare password
        const match= await comparePassword(password, user.password);
        if(!match){
            return res.status(400).json({error: "Wrong password.. "}); 
        }
        //create jwt
        const token= jwt.sign({_id : user._id},process.env.JWT_SECRET , {expiresIn: "1d",});
        user.password= undefined ;
        res.json({user,token});
    }
    catch(err)
    {
        return res.status(400).json({error: "Something went wrong "});
    }
}