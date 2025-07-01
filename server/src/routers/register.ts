import { Router } from "express";
import signinController from "../controllers/signin";
import loginController from "../controllers/login";
import logoutController from "../controllers/logout";

const router = Router();
router.post("/signin", signinController);
router.post("/login", loginController);
router.post("/logout", logoutController);
export default router;
