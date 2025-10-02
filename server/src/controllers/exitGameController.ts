import { Request, Response } from "express";
import {
  finishGame,
  getAvailableGames,
  getGame,
  getJoinedGames,
  userColor,
} from "../services/game.services";
import { Result } from "../interfaces/game";

/*The user sends to resign the game
 * The controller fetches his id and gets his color from the gameId
 * The controller then updates the field of the game with finished and result is opposite color is winner
 * The controller then sends a response with message successfull then the user can successfully create another game
 *  */
export const resignGameController = async (req: Request, res: Response) => {
  try {
    const { userId } = req as any;
    const game = await getJoinedGames(userId);
    if (!game)
      res.status(400).json({ message: "No available game to resign from" });
    const gameId = game[0]._id;
    const stringGameId = gameId.toString();
    const color = await userColor(stringGameId, userId);
    if (color === "w") {
      await finishGame(stringGameId, Result.BlackWon);
    } else if (color === "b") {
      await finishGame(stringGameId, Result.WhiteWon);
    } else {
      await finishGame(stringGameId, Result.Draw);
    }
    res.status(200).json({ message: "You resigned the game" });
  } catch {
    console.log("error");
    res.status(400).json({ message: "Unknown error occured" });
  }
};
