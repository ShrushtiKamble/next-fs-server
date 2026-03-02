const router=require('express').Router();
const auth = require('../controllers/auth');
const {requireSignin,isAdmin}=require('../middlewares/auth');

// router.get('/',auth.time);

// router.get('/about',auth.about);
router.post('/register',auth.register);
router.post('/login',auth.login);

router.get('/user-secret',requireSignin,(req, res)=>
{
    res.json({userId:req.user._id});
});
router.get('/admin-secret',requireSignin,isAdmin,(req, res)=>{
    res.json({message: "You have logged in to admin page"});
});

module.exports=router;