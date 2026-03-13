import {Router} from 'express';
import { signUp } from '../controllers/auth.controller.js';
import { signIn } from '../controllers/auth.controller.js';

const authRouter = Router();

authRouter.route("/sign-up").post(signUp);
authRouter.post('/sign-in', signIn)
authRouter.post('/sign-out', (req, res) => {
    res.send({title : 'Sign Out'});
})


export default authRouter;