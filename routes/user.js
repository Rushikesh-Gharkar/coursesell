const express = require("express")
const userroute = express.Router()
const {UserModel} = require("../db")
const bcrypt = require("bcrypt")
const z = require("zod")
const jwt = require("jsonwebtoken")
const { id } = require("zod/locales")
const {JWT_SECRET_User} = require("../config")
// const JWT_SECRET_User = "akfjbskbkal"

userroute.post("/signup" ,async (req , res)=>{

    const UserInfo = z.object({
        email:z.string().email(),
        password : z.string().min(4).max(10),
        firstname: z.string().min(3).max(10),
        lastname: z.string().min(3).max(12)
    }) 

    const ValidateUser = UserInfo.safeParse(req.body);
    if(!ValidateUser.success){
        return res.status(500).send({
            msg:"Incorrect Input",
            error:ValidateUser.error.errors
        })
    }

    const {email , password , firstname , lastname} = ValidateUser.data

    try{
        const existingUser = await UserModel.findOne({email})
        if(existingUser){
            return res.status(409).send({
                msg:"Email already exists"
            })
        }
    

    const HashedPass = await bcrypt.hash(password , 5)
    
        await UserModel.create({
            email:email,
            password: HashedPass,
            firstname:firstname,
            lastname:lastname
        })
        res.send({
            msg:"Signup Successful"
        })
    }catch(e){
        res.status(500).send({
            msg:"Signup failed",
            error:e.message
        })
    }

})

userroute.post("/signin" ,async (req , res)=>{
    const {email , password} = req.body;
    try{
        const finduser = await UserModel.findOne({
            email:email,
        })
        if(!finduser){
            return res.send(409).send({
                msg:"Incorrect Credentials"
            })
        }
        const Valid_Password = await bcrypt.compare(password , finduser.password)
        if(!Valid_Password){
           return res.status(500).send({msg:"User does not exist"})
        }
        const token = jwt.sign({
            id:finduser._id , email: finduser.email
        },JWT_SECRET_User)

        res.send({
            token : token
        })

    }catch(e){
         return res.status(409).send({
            msg:"Something went wrong",
            error: e.message
         })
    }
})

userroute.get("/purchases" , (req , res)=>{
    
})

module.exports = {
    userroute : userroute
}