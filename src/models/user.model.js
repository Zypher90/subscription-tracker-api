import mongoose from "mongoose";

const userSchema = mongoose.Schema({
    name : {
        type: String,
        required: [true, "Username is required"],
        trim: true,
        minLength: 0,
        maxLength: 50,
    },
    email: {
        type: String,
        required: [true, "Email is required"],
        unique: [true, "Email is already registered"],
        minLength: 5,
        maxLength: 50,
        trim : true,
    },
    password: {
        type: String,
        required: [true, "Password is required"],
        trim: true,
        minLength: [8, "Minimum password length is 8"],
    }
});

const User = mongoose.model('User', userSchema);

export default User;