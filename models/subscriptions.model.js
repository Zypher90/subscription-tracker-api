import mongoose from "mongoose";

const subSchema = mongoose.Schema({
    name : {
        type: String,
        required: [true, "Subscription name is required"],
        trim: true,
        minLength: 3,
        maxLength: 50,
    },
    price: {
        type: Number,
        required: [true, "Subscription price is required"],
        min: [0, "Price must be greater than 0"],
    },
    currency: {
        type: String,
        trim: true,
        minLength: 0,
        maxLength: 50,
        default: "USD",
    },
    frequency: {
        type: String,
        required: [true, "Subscription frequency is required"],
        enum: ["daily", "weekly", "monthly", "quarterly", "yearly"],
    },
    category: {
        type: String,
        required: true,
    },
    paymentMethod: {
        type: String,
        required: true,
        trim: true,
    },
    status: {
        type: String,
        enum: ["active", "cancelled", "expired"],
        default: "active",
    },
    startDate: {
        type: Date,
        required: true,
        validate: {
            validator: (val) =>{
                return val <= Date.now();
            },
            message: "Start date cannot be in the future",
        }
    },
    renewalDate: {
        type: Date,
        validate: {
            validator: function (val) {
                return val > this.startDate;
            },
            message: "Renewal Date must be after start date",
        }
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
        index: true,
    }
})

subSchema.pre("save", function (next) {
    if(!this.renewalDate){
        const renewalPeriods = {
            daily: 1,
            weekly: 7,
            monthly: 30,
            quarterly: 120,
            yearly: 365,
        }

        this.renewalDate = new Date(this.startDate);
        this.renewalDate.setDate(this.renewalDate.getDate() + renewalPeriods[this.frequency]);
    }

    if(this.renewalDate < Date.now()){
        this.status = "expired";
    }

    next()
})

const subModel = mongoose.model("Subscription", subSchema);

export default subModel;