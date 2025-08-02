const express = require("express")
const adminroutes = express.Router();
const {AdminModel} = require("../db")
const z = require("zod")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")
const {JWT_SECRET_ADMIN} = require("../config");
// const JWT_SECRET_ADMIN = "paijfpaiwjiod"
const { adminMiddleware } = require("./middleware/admin");

adminroutes.post("/signup" ,async (req , res)=>{
   const AdminInfo = z.object({
        email:z.string().email(),
        password : z.string().min(4).max(10),
        firstname: z.string().min(3).max(10),
        lastname: z.string().min(3).max(12)
    }) 

    const ValidateAdmin = AdminInfo.safeParse(req.body);
    if(!ValidateAdmin.success){
        return res.status(500).send({
            msg:"Incorrect Input",
            error:ValidateAdmin.error.errors
        })
    }

    const {email , password , firstname , lastname} = ValidateAdmin.data

    try{
        const existingAdmin = await AdminModel.findOne({email})
        if(existingAdmin){
            return res.status(409).send({
                msg:"Email already exists"
            })
        }
    

    const HashedPass = await bcrypt.hash(password , 5)
    
        await AdminModel.create({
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

adminroutes.post("/signin" ,async (req , res)=>{
     const {email , password} = req.body;
    try{
        const findAdmin = await AdminModel.findOne({
            email:email,
        })
        if(!findAdmin){
            return res.send(409).send({
                msg:"Incorrect Credentials"
            })
        }
        const Valid_Password = await bcrypt.compare(password , findAdmin.password)
        if(!Valid_Password){
           return res.status(500).send({msg:"User does not exist"})
        }
        const token = jwt.sign({
            id:findAdmin._id , email: findAdmin.email
        },JWT_SECRET_ADMIN)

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

adminroutes.post("/course" ,adminMiddleware,async (req , res)=>{
    const adminId = req.userId;
    const{title , description , price , imageUrl} = req.body;

  const Course = await AdminModel.create({
        title , description , price , imageUrl ,creatorId: adminId
    })
    res.send({
        msg:"Course created Successfully.",
        CourseId : Course._id
    })
})

adminroutes.put("/course" ,adminMiddleware,async (req , res)=>{
        const CourseId = req.params.CourseId;
        const {title , description , price , imageUrl} = req.body;
        try{
            const UpdateCourse = await AdminModel.findByIdAndUpdate(
                CourseId,
                {title,description , price , imageUrl},
                {new:true}
            )
            if(!UpdateCourse){
               return res.status(404).send({msg:"Course not found"})
            }
            res.send(UpdateCourse)
        }catch(e){
            res.status(500).send({
                msg:"Error while updating the data"
            })
        }
})

adminroutes.get("/course/bulk" ,adminMiddleware, (req , res)=>{
    
})

module.exports={
    adminroutes : adminroutes
}