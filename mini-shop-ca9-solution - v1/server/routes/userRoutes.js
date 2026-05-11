import express from "express";
import UserModel from "../models/user.js";
import bcrypt from 'bcrypt'

//route handler to organize API endpoints
const router = express.Router();

router.post("/register", async (req, res) => {
  try {
    const { userName, email, password, phoneno,role} = req.body;
    const existingUser = await UserModel.findOne({email})
    if(existingUser){
      return res.status(400).json({
        message:"User already exists!"
      })
    }
    const hashedPassword = await bcrypt.hash(password,10);

    const user = new UserModel({
      userName,
      email,
      password:hashedPassword,
      phoneno,
      role
    });

    await user.save();

    res.json({
      message: "User registered successfully",
      data: user,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error savin g user",
    });
  }
});


router.post("/login", async (req,res)=>{
  try{
    const {email,password} = req.body;
    console.log(email, password)
    const user = await UserModel.findOne({email});

    if(!user){
      return res.status(400).json({message:"User not found"});
    }
  const isMatch = await bcrypt.compare(password, user.password);
  console.log("hello", isMatch)
    if (!isMatch) return res.status(400).json({ message: "Incorrect password" });

    res.json({
      message:"Login successful",
      user:user  
    });

  }catch(error){
    res.status(500).json({message:"Server error"});
  }
});


export default router;
