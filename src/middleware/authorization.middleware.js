import jwt from 'jsonwebtoken'
import env from '../config/env.js'
import User from '../models/user.model.js';

const authorize = async (req, res, next) => {
    try {
        let token;

        if(req.headers.authorization && req.headers.authorization.startsWith('Bearer ')) {
            token = req.headers.authorization.split(' ')[1];
        }
        if(!token) {
            res.status(401).send({
                message:'Unauthorized',
            })
        }
        const verified = jwt.verify(token, env.JWT_SECRET);

        const user =  await User.findById(verified.userID)
        if(!user) {
            res.status(401).send({
                message:'User Not Found',
            })
        }
        req.user = user
        next()
    }catch (error) {
        res.status(401).send({
            message: 'Unauthorized',
            error: error.message,
        })
    }
}

export default authorize;