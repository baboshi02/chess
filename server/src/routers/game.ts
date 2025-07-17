import { Router } from "express";
import createGameController from "../controllers/createGame";
import joinGameController from "../controllers/joinGame";
import showGameController from "../controllers/viewGame";

const router = Router();
router.post("/", createGameController);
router.get("/:id", joinGameController);
//TODO: Create contoller for getting all games
router.get("/", showGameController);
export default router;
