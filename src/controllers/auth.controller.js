import mongoose from 'mongoose';
import User from "../models/user.model.js";
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import env from "../config/env.js";

export const signUp = async (req, res, next) => {
    const session = await mongoose.startSession();
    session.startTransaction();
    try {
        const {name, email, password} = req.body;
        const exUser = await User.findOne({email: email});
        if(exUser){
           const error = new Error('User already exists');
           error.status = 404;
           throw error;
        }
        const salt = await bcrypt.genSalt(10);
        const hashPwd = await bcrypt.hash(password, salt);

        const newUser = await User.create([{name, email, password: hashPwd}], {session});
        const token = jwt.sign({userID : newUser._id},
            env.JWT_SECRET, {expiresIn: env.JWT_EXPIRY});

        await session.commitTransaction()
        await session.endSession()

        res.status(201).json({
                success: true,
                message: "User signed up successfully",
                data : {
                    token,
                    user: newUser,
                }
            }
        )
    }

    catch(err) {
        await session.abortTransaction()
        await session.endSession()
        next(err)
    }

}

export const signIn = async (req, res, next) => {
    try{
        const {email, password} = req.body;
        const user = await User.findOne({email: email});
        if(!user){
            const error = new Error('User does not exist');
            error.status = 404;
            throw error;
        }

        const isPwdValid = await bcrypt.compare(password, user.password)
        if(!isPwdValid){
            const error = new Error('Incorrect password');
            error.status = 401;
            throw error;
        }

        const token = jwt.sign({userId : user._id},
            env.JWT_SECRET, {expiresIn: env.JWT_EXPIRY});

        res.status(200).json({
            success: true,
            message: "User signed in successfully",
            data : {
                token,
                user: user,
            }
        })
    }catch(err){
        next(err)
    }
}

export const signOut = async (req, res, next) => {

}