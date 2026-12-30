const usermodel=require("../models/user.model")
const tokenblacklistmodel=require("../models/blacklist.model")
const bcrypt=require('bcryptjs')
const jwt=require('jsonwebtoken')



const cookieOptions={
    httpOnly: true,
    secure: process.env.NODE_ENV==="production",
    sameSite: "lax"
}
const cookieMaxAge=2 * 24 * 60 * 60 * 1000

async function registercontroller(req,res){
    const {username,email,password}=req.body
    if(!username||!email|| !password){
        return res.status(400).json({
            message:"please provide deatils"
        })
    }
    const isuserexist=await usermodel.findOne({
        $or:[
            {username},{email}
        ]
    })
    if(isuserexist){
        return res.status(400).json({
            message:"account already exist"
        }
    )}
    const hash=await bcrypt.hash(password,10)
    const user=await usermodel.create({
        username,
        email,
        password:hash
    })
    const token=jwt.sign({
        id:user._id,
        username:user.username
    },process.env.JWT_SECRET,{expiresIn :"2d"})
    res.cookie("token",token,{...cookieOptions,maxAge:cookieMaxAge})
    res.status(201).json({
        message:"user register successfully",
        user:{
            id:user._id,
            username:user.username,
            email:user.email
        }
    })


}
/**
 * @name  logincontroller
 * @description  lohin a user
 * @access   public
 */
async function logincontroller(req,res){
    const {email,password}=req.body
    if(!email||!password){
        return res.status(400).json({
            message:"please provide email and password"
        })
    }
    const user=await usermodel.findOne({email})
    if(!user){
        return res.status(400).json({
            message: "invalid email or password"
          })
    }
    const ispasswordvalid=await bcrypt.compare(password,user.password)
    if(!ispasswordvalid){
        return res.status(400).json({
            message:"invalid email or password"
        })
    }
    const token =jwt.sign({
        id:user.id,username:user.username
    },process.env.JWT_SECRET,{expiresIn:'2d'})
    res.cookie("token",token,{...cookieOptions,maxAge:cookieMaxAge})
    res.status(200).json({  
        message:"user loggedin successfully",
        user:{
            id:user._id,
            username:user.username,
            email:user.email
        }
    })

}
async function logoutusercontroller(req,res){
    const token=req.cookies.token
    if(token){
        await tokenblacklistmodel.create({token})
    }
    res.clearCookie("token",cookieOptions)
    res.status(200).json({
        message:"user logged out successfully"
    })
}

async function getmecontroller(req,res){
    const user=await usermodel.findById(req.user.id)
    if(!user){
        return res.status(401).json({
            message:"user not found"
        })
    }
    res.status(200).json({
        message:"user detail fetched",
        user:{
            id: user._id,
            username:user.username,
            email:user.email
        }
    })
}
module.exports={
    registercontroller,logincontroller,logoutusercontroller,getmecontroller
}