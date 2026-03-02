require('dns').setDefaultResultOrder('ipv4first');

require('dotenv').config();
console.log("DATABASE STRING =", process.env.DATABASE);

const express=require('express');
const morgan = require('morgan');
const mongoose= require('mongoose');

const cors = require('cors');
// const authRoutes= require('./routes/auth');
const {readdirSync}=require('fs');




const app=express();
app.use(cors());
app.use("/api/uploads",express.static("uploads"));

//db
mongoose.connect(process.env.DATABASE).then(()=>console.log("Db connected")).catch(err => console.log("DB error => ",err));

//middlewares
app.use(morgan('dev'));

app.use(express.json({limit:"5mb"}));
// route middlewares
readdirSync('./routes').forEach((file)=>{
    const route=require(`./routes/${file}`);
    app.use('/api',route);
});
// app.use('/api',authRoutes);



app.listen(8000,()=>{
    console.log('Server is running on port 8000...');
});