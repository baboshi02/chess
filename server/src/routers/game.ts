import { Router } from "express";
import createGame from "../controllers/createGame";
import joinGame from "../controllers/joinGame";
import { validGames, allGames } from "../controllers/viewGame";
import move from "../controllers/move";
import position from "../controllers/position";

const router = Router();
router.post("/", createGame);
router.get("/", validGames);
router.get("/all", allGames);
router.post("/:id", joinGame);
router.post("/:id/move", move);
router.get("/:id/position", position);
//TODO: Create contoller for getting all games
export default router;
