const express = require('express');
const colors = require('colors');
const dotenv = require('dotenv');
const cors = require('cors');

const connectDB = require('./config/db');
const authRouutes = require("./routes/authRoutes")
const categoryRoutes = require("./routes/categoryRoutes")
const productRoutes = require("./routes/productRoutes")
const app = express();

app.use(cors());
app.use(express.json());
app.use("/auth",authRouutes);
app.use("/category",categoryRoutes);
app.use("/product",productRoutes);
dotenv.config();

connectDB();

app.get('/', (req,res)=>{
    res.send("<h1>Welcome to Online Shopping!</h1>");
})

app.listen(process.env.PORT, ()=>{
    console.log(`Server Successfully running on ${process.env.PORT}`.bgMagenta);
})