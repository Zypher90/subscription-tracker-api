import jwt from 'jsonwebtoken'
import {JWT_SECRET} from '../config/env.js'
import User from '../models/User.model,js';

const authorize = (req, res, next) => {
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
        const verified = jwt.verify(token, JWT_SECRET);

        const user =  await User.findById(verified.userID)
        if(!user) {
            res.status(401).send({
                message:'Unauthorized',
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