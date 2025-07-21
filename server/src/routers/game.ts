import { Router } from "express";
import createGame from "../controllers/createGame";
import joinGame from "../controllers/joinGame";
import { availableGames, allGames } from "../controllers/viewGame";
import move from "../controllers/move";
import position from "../controllers/position";
import joinedGames from "../controllers/joinedGames";

const router = Router();
router.post("/", createGame);
//get games that user is not participated in
router.get("/available", availableGames);
router.get("/all", allGames);
//get games that user is participated in
router.get("/", joinedGames);
router.post("/:gameId", joinGame);
router.post("/:gameId/move", move);
router.get("/:gameId/position", position);
//TODO: Create contoller for getting all games
export default router;
