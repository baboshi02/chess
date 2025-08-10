import { Router } from "express";
import signinController from "../controllers/singinController";
import loginController from "../controllers/loginController";
import logoutController from "../controllers/logoutController";

const router = Router();
router.post("/signin", signinController);
router.post("/login", loginController);
router.post("/logout", logoutController);
export default router;
