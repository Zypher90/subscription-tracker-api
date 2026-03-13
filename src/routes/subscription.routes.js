import {Router} from "express";
import authorize from "../middleware/authorization.middleware.js";
import {createSubscription, getUserSubscriptions} from "../controllers/subscription.controllers.js";

const subscriptionRouter = Router();

subscriptionRouter.get('/', (req, res) => {
    res.send({title: "GET all subscriptions"});
});

subscriptionRouter.get('/:id', (req, res) => {
    res.send({title: "GET subscription by id"});
})

subscriptionRouter.route("/create").post(authorize, createSubscription );

subscriptionRouter.put('/:id', (req, res) => {
    res.send({title: "UPDATE subscription"});
})

subscriptionRouter.delete('/:id', (req, res) => {
    res.send({title: "DELETE subscription"});
})

subscriptionRouter.route("/:id").get(authorize, getUserSubscriptions)

subscriptionRouter.put('/:id/cancel', (req, res) => {
    res.send({title: "CANCEL subscription"});
})

subscriptionRouter.get('/upcoming-renewals', (req, res) => {
    res.send({title: "GET upcoming subscriptions"});
})

export default subscriptionRouter;