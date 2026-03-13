import {Router} from "express";
import {getUsers, getUser, createUser} from "../controllers/users.controller.js";
import authorize from "../middleware/authorization.middleware.js";

const userRouter = Router();

userRouter.get('/', authorize, getUsers);

userRouter.get('/:id', authorize ,getUser);

userRouter.post('/', authorize ,createUser);

userRouter.post('/:id', (req, res) => {
    res.send({title : 'UPDATE user'});
})

userRouter.delete('/:id', (req, res) => {
    res.send({title : 'DELETE user'});
})

export default userRouter;