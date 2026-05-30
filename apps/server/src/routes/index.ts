import { Router } from "express";
import signin_controller from "../controllers/signin_controller.js";


const router: Router = Router();

router.post('/signin', signin_controller);

export default router;