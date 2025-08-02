const express = require("express")
require('dotenv').config()
const app = express();
app.use(express.json())
const mongoose = require("mongoose")
const {courseroute} = require("./routes/course")
const {userroute} = require("./routes/user");
const {adminroutes} = require("./routes/admin")


app.use("/api/v1/course" , courseroute)
app.use("/api/v1/user" , userroute)
app.use("/api/v1/admin" , adminroutes)

async function dbmain(){
await mongoose.connect(process.env.MONGO_URL)
app.listen("3000")
console.log('Listening on port 3000');
}

dbmain()


 