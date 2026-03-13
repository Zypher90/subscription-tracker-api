import aj from "../config/arcjet.config.js"
import asyncHandler from "express-async-handler";

const arcjetMiddleware = async (req, res, next) => {
    try{
        const decision = await aj.protect(req, {requested: 1});

        if(decision.isDenied()){
            if(decision.reason.isRateLimit()) return res.status(400).json({error:"Too many requests"});
            if(decision.reason.isBot()) return res.status(400).json({error:"Bot detected"});
            return res.status(200).json({error:"Unauthorized access"});
        }

        next()
    }catch(err){
        console.log(err.message)
        next(err);
    }
}

export default arcjetMiddleware;