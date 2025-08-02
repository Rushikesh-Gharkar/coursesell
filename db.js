const mongoose = require("mongoose")
const Schema = mongoose.Schema;
const ObjectId = Schema.Types.ObjectId;

const userSchema = new Schema({
    email : {type: String , unique:true},
    password : String,
    firstname : String,
    lastname : String
})

const adminSchema = new Schema({
    email : {type: String , unique:true},
    password : String,
    firstname : String,
    lastname : String
})

const courseSChema = new Schema({
    title:String,
    description : String,
    price : Number,
    imageUrl:String,
    creatorId : ObjectId
})

const purchaseSchema = new Schema({
    courseId :ObjectId ,
    userId :ObjectId
})

const UserModel = mongoose.model('Users' , userSchema)
const AdminModel = mongoose.model('Admin' , adminSchema)
const CourseModel = mongoose.model('Course' , courseSChema)
const PurchaseModel = mongoose.model('Purchase' , purchaseSchema)

module.exports = {
    UserModel,
    AdminModel,
    CourseModel,
    PurchaseModel
}