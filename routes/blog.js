const router = require('express').Router();
const formidable =require('express-formidable');
const {requireSignin , isAdmin}= require('../middlewares/auth');

const blog=require('../controllers/blog');

router.post('/blog/create',requireSignin,isAdmin , formidable(),blog.create);
router.get('/blog/:slug',blog.read);
router.get('/blogs',blog.list);
router.put('/blog/:slug',requireSignin,isAdmin,formidable(),blog.update);
router.delete('/blog/:slug',requireSignin,isAdmin,blog.remove);

module.exports = router;
