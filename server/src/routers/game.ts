import { Router } from "express";
import createGameController from "../controllers/createGameController";
import joinGameController from "../controllers/JoinGameController";
import currentGameController from "../controllers/currentGameController";

const router = Router();
router.post("/create_game", createGameController);
router.post("/join_game", joinGameController);
export default router;
