const express = require("express")
const courseroute = express.Router()
const {CourseModel} = require("../db")


courseroute.post("/purchase" , (req , res)=>{
    
})

courseroute.get("/preview" , (req , res)=>{
    
})

module.exports={
    courseroute : courseroute
}
