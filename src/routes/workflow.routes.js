import {Router} from 'express';
import {sendReminder} from "../controllers/workflow.controllers.js";

const router = Router();

router.route("/subscription/reminder").post(sendReminder)

export default router;