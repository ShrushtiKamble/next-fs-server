const mongoose= require('mongoose');
const bcrypt = require("bcrypt");

const userSchema= new mongoose.Schema({
    name :
    {
        type: String,
        required : true,
        trim : true ,
        max : 32

    },
    email :
    {
        type: String,
        required : true,
        lowercase : true ,
        trim : true ,
        unique : true ,
    },
    password :
    {
        type : String ,
        required : true ,
    },
    role :
    {
        type : String,
        default :"Subscriber"
    }
},{timestamps:true});

module.exports =mongoose.model("User",userSchema);