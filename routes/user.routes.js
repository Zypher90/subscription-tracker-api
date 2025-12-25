import {Router} from "express";
import {getUsers, getUser} from "../controllers/users.controller.js";

const userRouter = Router();

userRouter.get('/', getUsers);

userRouter.get('/:id', getUser);

userRouter.post('/', (req, res) => {
    res.send({title : 'CREATE new user'});
})

userRouter.post('/:id', (req, res) => {
    res.send({title : 'UPDATE user'});
})

userRouter.delete('/:id', (req, res) => {
    res.send({title : 'DELETE user'});
})

export default userRouter;