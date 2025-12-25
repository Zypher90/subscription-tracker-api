import mongoose from 'mongoose';
import {DB_URI, NODE_ENV} from "../config/env.js";

if(!DB_URI) {
    throw new Error('MongoDB URI is missing');
}

const connectDB = async() => {
    try {
        await mongoose.connect(DB_URI);
        console.log(`Connected to MongoDB server in ${NODE_ENV} mode`);
    }
    catch(err) {
        console.log(err);
        process.exit(1);
    }
}

export default connectDB;