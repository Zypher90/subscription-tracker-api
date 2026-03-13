import subModel from "../models/subscriptions.model.js";
import {workflowClient} from "../config/upstash.config.js";
import env from "../config/env.js";

export const createSubscription = async (req, res) => {
    try{
        const subscription = await subModel.create({
            ...req.body,
            user: req.user._id
        });
        const {workflowRunId} = await workflowClient.trigger({
            url: `${env.SERVER_URL}/api/v1/workflows/subscription/reminder`,
            body:{
                subscriptionID: subscription.id
            },
            headers:{
                "content-type": "application/json"
            },
            retries: 0
        })
        res.status(201).json(
            {
                status: "success",
                data: subscription
            }
        );
    }catch(err){
        console.log(err.message);
        throw err;
    }
}

export const getUserSubscriptions = async (req, res) => {
    try{
        const subscriptions = await subModel.find({user: req.params.id});

        res.status(200).json(
            {
                status: "success",
                data: subscriptions
            }
        )
    }catch (err){
        console.log(err.message);
        throw err;
    }
}