const jwt = require("jsonwebtoken");
const HttpError = require("../models/errorModel");

// auth middleware for authorization
const authMiddleware = async (req, res, next) => {
    const Authorization = req.headers.Authorization || req.headers.authorization;

    if (Authorization && Authorization.startsWith("Bearer"))
    {
        const token = Authorization.split(" ")[1] ///Bearer (token)
        // verify token
        jwt.verify(token, process.env.JWT_SECRET, (err, info) => {
            if(err){
                return next(new HttpError("Unauthorized, Invalid token", 403));
            }

            // This is a payload embedded in the generation of the token
            req.user = info;
            next();
        })
    } else {
        return next(new HttpError("Unauthorized No Token", 402));
    }
}
module.exports = authMiddleware;