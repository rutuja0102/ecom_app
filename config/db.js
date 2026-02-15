const mongoose = require('mongoose');
const colors = require('colors');
const connectDB = async()=>{
    try{
        let conn=await mongoose.connect(process.env.MONGO_URL);
        console.log(`Successfully connected to the mongoDB server ${conn.connection.host}`.bgBlue);
    }catch(error){
        console.log("Error while connecting to the database");
    }
}

module.exports=connectDB;