const { hashPassword, comparePassword } = require("../helper/authHelper");
const authModel = require("../models/authModel");
const jwt = require('jsonwebtoken');

const createNewUserController = async(req,res)=>{
    try{
        // validation
        let {name, email, password, phone, address, answer} = req.body;
        if(!name){
            return res.send({error:"Name is required"});
        }
        if(!email){
            return res.send({error:"Email is required"});
        }
        if(!password){
            return res.send({error:"Password is required"});
        }
        if(!phone){
            return res.send({error:"Phone is required"});
        }
        if(!address){
            return res.send({error:"Address is required"});
        }
        if(!answer){
            return res.send({error:"Answer is required"});
        }

        // check user
        let existinguser = await authModel.findOne({email});
        
        if(existinguser){
            res.status(200).send({
                success:true,
                message:"User already exists"
            })
        }

        const hashedPassword = await hashPassword(password);

        const user = await new authModel({name,email,password:hashedPassword,phone,address,answer}).save()
        res.status(201).send({
            success:true,
            message:"New user created successfully!",
            user
        })
    }catch(error){
        res.status(500).send({
            success:false,
            message:"Error While Creating new user",
            error: error.message
        })
    }
}

const loginController = async(req,res)=>{
    try{
        const {email, password} = req.body;
        // validation
        if(!email || !password){
            return res.send({Error:"Invalid email or password"});
        }

        // find user and login
        const user = await authModel.findOne({email});
        if(!user){
            return res.status(404).send({
                success:false,
                message:"Email is not registered"
            });
        }

        // compare password
        const match = await comparePassword(password, user.password);
        if(!match){
            return res.status(404).send({
                success:false,
                message:"Invalid Password"
            });
        }
        
        // create jwt token
        let token = jwt.sign({_id:user._id},process.env.JWT_SECRET,{expiresIn:"7d"});
        console.log("Generated JWT token:", token);
        console.log("Using secret:", process.env.JWT_SECRET);
        res.status(201).send({
            success:true,
            message:"Login Successful",
            user:{
                name:user.name,
                email:user.email,
                phone:user.phone,
                address:user.address,
                answer:user.answer,
                role:user.role,
                _id:user._id
            },
            token
        })
    }catch(error){
        res.status(500).send({
            success:false,
            message:"Error While Login",
            error: error.message
        })
    }
};

module.exports={createNewUserController, loginController};