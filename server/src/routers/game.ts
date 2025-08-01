import { Router } from "express";
import createGameController from "../controllers/createGame";
import joinGameController from "../controllers/joinGame";
import {
  availableGamesController,
  allGamesController,
} from "../controllers/viewGame";
import moveController from "../controllers/move";
import positionController from "../controllers/gamePosition";
import joinedGamesController from "../controllers/joinedGames";

//TODO: change name of position controller because it now not returns only the position but the whole game
const router = Router();
router.post("/", createGameController);
router.get("/available", availableGamesController);
router.get("/all", allGamesController);
router.get("/joined", joinedGamesController);
router.post("/:gameId/join", joinGameController);
router.post("/:gameId/move", moveController);
router.get("/:gameId/position", positionController);
//TODO: Create contoller for getting all games
export default router;
