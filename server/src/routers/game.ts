import { Router } from "express";
import createGameController from "../controllers/createGameController";
import joinGameController from "../controllers/joinGameController";
import {
  availableGamesController,
  allGamesController,
} from "../controllers/viewGameController";
import moveController from "../controllers/makeMoveController";
import chessGameController from "../controllers/getGameController";
import joinedGamesController from "../controllers/getJoinedGamesController";
import { resignGameController } from "../controllers/exitGameController";

const router = Router();
router.post("/", createGameController);
router.get("/available", availableGamesController);
router.get("/all", allGamesController);
router.get("/joined", joinedGamesController);
router.post("/:gameId/join", joinGameController);
router.post("/:gameId/move", moveController);
router.get("/:gameId/", chessGameController);
router.put("/resign", resignGameController);
export default router;
