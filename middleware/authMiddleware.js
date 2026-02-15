const jwt= require('jsonwebtoken');
const authModel= require('../models/authModel');

const requireSignIn = async (req, res, next)=>{
    console.log("Authorization Header:", req.headers.authorization);
    try{
        const decode=jwt.verify(req.headers.authorization, process.env.JWT_SECRET);
        console.log("JWT payload:", decode);
        req.user= decode;
        next();
    }catch(error){
        console.log(error);
    }
}

const isAdmin= async (req, res, next)=>{
    try{
        const user= await authModel.findById(req.user._id)
        if(user.role !== 1){
           return res.status(401).send({
                success:false,
                message:"Not an Authorised User"
            })
        }
        else{
            next();
        }
    }catch(error){
        console.log(error);
    }
}

module.exports={requireSignIn, isAdmin};