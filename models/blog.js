const mongoose = require('mongoose');


const blogSchema= new mongoose.Schema({
    title : {
        type : String ,
        required : true ,
        max : 320,

    },
    slug :{
        type : String ,
        lowercase : true ,
        unique: true ,
        index : true,
        required : true,

    },
    content :{
        type :{},
        required: true ,
    },
    category: String ,
    image : String,
    postedBy:{
        type: mongoose.Schema.Types.ObjectId, //populate()
        ref : "User",
    },
},{timestamps: true});

module.exports = mongoose.model("Blog",blogSchema);