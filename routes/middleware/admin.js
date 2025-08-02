const {JWT_SECRET_ADMIN} = require("../../config")
const jwt = require("jsonwebtoken")

function adminMiddleware(req , res , next){
    const token = req.headers.token;
    const Validtoken = jwt.verify(token , JWT_SECRET_ADMIN)
    if(Validtoken){
        req.userId = Validtoken.id;
        next()
    }else{
        res.send({
            message:"There was some error."
        })
    }
}

module.exports = {
    adminMiddleware : adminMiddleware
}