const Blog= require('../models/blog');
const slugify = require('slugify');
const fs=require('fs');
const sharp= require('sharp');

exports.create= async (req, res)=>{
    try{
        // console.log("req.fields =>",req.fields);
        // console.log("req.files =>",req.files);
        const {title, content , category} = req.fields;
        const {path , type} = req.files.image;
        console.log(path, type);
        //validation
        if(!title || !title.trim()){
            return res.status(400).json({error:"Title is required."});
        }
        if(!content || !content.trim()){
            return res.status(400).json({error:"Content is required."});
        }
        if(!category || !category.trim()){
            return res.status(400).json({error:"Category is required."});
        }
         if(!path || !type){
            return res.status(400).json({error:"image is required."});
        }

    const blog= new Blog({
        title,
        slug : slugify(title),
        content,
        category,
        postedBy: req.user._id,
    });

    const existingBlog= await Blog.findOne({slug : slugify(title)});
    //check for existing title
    if(existingBlog){
        return res.status(400).json({error:"Title is taken."});
    }
    //save image in local directory
    const imageFileName =`${blog._id}.${type.split('/')[1]}`; 
    // fs.copyFileSync(path,`./uploads/${imageFileName}`);
    await sharp(path).resize(1200).toFile(`./uploads/${imageFileName}`);
    blog.image= imageFileName;
    await blog.save();
    res.json(blog);

    }
    catch(err){
        return res.status(400).json({error: "Error creating blog post"});
    }
}

exports.read = async (req,res) =>{
    try{
        const {slug} = req.params;
        const blog = await Blog.findOne({slug}).populate("postedBy","name");
        res.json(blog);
    }
    catch(err){
        return res.status(500).json({error : "error fetching blog post.."});
    }
}
exports.list = async (req,res) =>{
    try{
        
        const blogs = await Blog.find({}).populate("postedBy","name").sort({created:-1});
        res.json(blogs);
    }
    catch(err){
        return res.status(500).json({error : "error fetching blog post.."});
    }
}

exports.update= async (req, res)=>{
    try{
        // console.log("req.fields =>",req.fields);
        // console.log("req.files =>",req.files);
        const {title, content , category} = req.fields;
        const {path , type} = req.files.image;
        const {slug} = req.params;

        console.log(path, type);
        //validation
        if(!title || !title.trim()){
            return res.status(400).json({error:"Title is required."});
        }
        if(!content || !content.trim()){
            return res.status(400).json({error:"Content is required."});
        }
        if(!category || !category.trim()){
            return res.status(400).json({error:"Category is required."});
        }
         if(!path || !type){
            return res.status(400).json({error:"image is required."});
        }

    const blog = await Blog.findOne({slug });
    //check for existing blog
    if(!blog){
        return res.status(400).json({error :"Blog not found"});
    }
    //check if image is updated
    if(req.files.image){
        fs.unlinkSync(`./uploads/${blog._id}.${blog.image.split(".")[1]}`);
        const imageFileName =`${blog._id}.${type.split('/')[1]}`;
        // fs.copyFileSync(path,`./uploads/${imageFileName}`);
        await sharp(path).resize(1200).toFile(`./uploads/${imageFileName}`);
         blog.image= imageFileName;

    }

    blog.title=title;
    blog.slug = slugify(title);
    blog.content= content;
    blog.category= category;
    
 
   
   
    await blog.save();
    res.json(blog);

    }
    catch(err){
        console.log(err);
        return res.status(400).json({error: "Error updating blog post"});
    }
}

exports.remove = async (req,res)=>{
    try{
        const {slug}= req.params;
        const blog= await Blog.findOneAndDelete({slug});
        if(blog){
            fs.unlinkSync(`./uploads/${blog._id}.${blog.image.split(".")[1]}`);
            res.json({Message: "Blog deleted successfully"});
    }
        }
    catch(err){
        console.log(err);
        return res.status(400).json({error : "Error deleting the blog "});
    }
}
 