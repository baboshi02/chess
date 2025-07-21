import { Router } from "express";
import createGameController from "../controllers/createGame";
import joinGameController from "../controllers/joinGame";
import {
  showGameController,
  showAllGameController,
} from "../controllers/viewGame";
import moveController from "../controllers/move";

const router = Router();
router.post("/", createGameController);
router.post("/move", moveController);
router.get("/", showGameController);
router.get("/all", showAllGameController);
router.get("/:id", joinGameController);
//TODO: Create contoller for getting all games
export default router;
