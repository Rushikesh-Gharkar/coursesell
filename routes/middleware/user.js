const {JWT_SECRET_User} = require("../../config")
const jwt = require("jsonwebtoken")

function userMiddleware(req , res , next){
    const token = req.headers.token;
    const Validtoken = jwt.verify(token , JWT_SECRET_User)
    if(Validtoken){
        req.userId =  Validtoken.id;
        next()
    }else{
        res.send({
            msg:"User verification failed"
        })
    }
}

module.exports = {
    userMiddleware: userMiddleware
}
