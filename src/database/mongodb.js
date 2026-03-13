import mongoose from 'mongoose';
import env from "../config/env.js";

if(!env.DB_URI) {
    throw new Error('MongoDB URI is missing');
}

const connectDB = async() => {
    try {
        await mongoose.connect(env.DB_URI);
        console.log(`Connected to MongoDB server in ${env.NODE_ENV} mode`);
    }
    catch(err) {
        console.log(err);
        process.exit(1);
    }
}

export default connectDB;