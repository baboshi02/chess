import { FilterQuery, QuerySelector, Types, UpdateQuery } from "mongoose";
import { GameModel } from "../models/game";
import { GameInterface, Result, Status } from "../interfaces/game";
import { GameNotFoundError } from "../errors/ApiErrors";
import { Chess, Color } from "chess.js";
import { UserInterface } from "../interfaces/user";

/**Create a game for the playerId provided
 *@param playerId id of player
 *@returns game created
 */
export const createGame = async (playerId: string) => {
  return await GameModel.create({ player1: playerId });
};

/**Join a game
 *@param gameId id of game you want to join
 *@param userId id of user wants to join the game
 */
export const joinGame = async (gameId: string, userId: string) => {
  const game = await GameModel.findById(gameId);
  const player2ObjectId = new Types.ObjectId(userId);
  if (!game) throw new GameNotFoundError();
  const updateFields: UpdateQuery<GameInterface> = {
    player2: player2ObjectId,
    status: Status.InProgress,
  };
  //50 percent to get each color
  if (Math.random() < 0.5) {
    updateFields.playerWhite = game.player1;
    updateFields.playerBlack = player2ObjectId;
  } else {
    updateFields.playerBlack = game.player1;
    updateFields.playerWhite = player2ObjectId;
  }
  updateFields.playerTurn = updateFields.playerWhite;
  return await game.updateOne(updateFields);
};

/**Check if user is in game.
 *@param playerId of the user you want to search for.
 *@param gameId optional to check if user is in specific game.
 *@returns boolean endicating if user is in game or not.
 */
export const isInGame = async (playerId: string, gameId?: string) => {
  let userInGame;
  if (gameId !== undefined) {
    userInGame = await GameModel.exists({
      _id: gameId,
      status: Status.InProgress,
      $or: [{ player1: playerId }, { player2: playerId }],
    });
  } else {
    userInGame = await GameModel.exists({
      status: Status.InProgress,
      $or: [{ player1: playerId }, { player2: playerId }],
    });
  }
  return Boolean(userInGame);
};

/**Returns all games
 *@returns games
 */
export const getAllGames = async () => {
  return await GameModel.find();
};

/**Return a specific game
 *@param gameId id of game you want to get
 *@returns game
 */
export const getGame = async (gameId: string, projection?: string) => {
  return await GameModel.findById(gameId, projection);
};

/**Get all available games for you to join
 * @param playerId id of player to get games for
 *@returns games available for playerId
 */
export const getAvailableGames = async (playerId: string) => {
  const Query: FilterQuery<GameInterface> = {
    status: Status.Pending,
    $nor: [{ player1: playerId, player2: playerId }],
  };
  return GameModel.find(Query);
};

/**Get all joined games of you
 * @param playerId id of player to get games for
 *@returns games available for playerId
 */
export const getJoinedGames = async (playerId: string) => {
  const playerObjectId = new Types.ObjectId(playerId);
  const Query: FilterQuery<GameInterface> = {
    status: Status.InProgress,
    $or: [{ player1: playerObjectId }, { player2: playerObjectId }],
  };
  const games = await GameModel.find(Query);
  return games;
};
/**Get past games of user
 *@param playerId id of player
 *@returns Game found
 */
export const getPastGames = async (playerId: string) => {
  const Query: FilterQuery<GameInterface> = {
    status: Status.Finished,
    $or: [{ player1: playerId }, { player2: playerId }],
  };
  return GameModel.find(Query);
};

/** finsih a current game
 * @param gameId id of game you want to finish
 * @param result result of game you want from enumerator Result
 */
export const finishGame = async (gameId: string, result: Result) => {
  const game = await getGame(gameId);
  if (!game) return null;
  await game.updateOne({ result, status: Status.Finished });
};

/**Make move and validate if move is invalid
 * @param gameId id of the game you want to move
 * @param move move you want to make as a string
 * @throws Error if move is invalid
 * It changes turn inside the function
 */
export const makeMove = async (gameId: string, move: string) => {
  const game = await getGame(gameId);
  if (!game) return null;
  const { fen, moves } = game;
  const chessGame = new Chess(fen);
  chessGame.move(move);
  const chessGameHistory = chessGame.history();
  const lastMoveIndex = chessGameHistory.length - 1;
  const lastMove = chessGameHistory[lastMoveIndex];
  const updatedFen = chessGame.fen();
  const UpdateFields: UpdateQuery<GameInterface> = {
    fen: updatedFen,
    moves: [...moves, lastMove],
  };
  await game.updateOne(UpdateFields);
  return lastMove;
};

/**Toggles player turn between player1 and player2
 *@param gameId id of game to toglle
 *
 */
export const toggleTurns = async (gameId: string) => {
  const game = await getGame(gameId);
  if (!game) return null;
  const updateFields: UpdateQuery<UserInterface> = {};
  const { playerWhite, playerBlack, playerTurn } = game;
  if (playerTurn.equals(playerWhite)) {
    updateFields.playerTurn = playerBlack;
  } else if (playerTurn.equals(playerBlack)) {
    updateFields.playerTurn = playerWhite;
  }
  await game.updateOne(updateFields);
};

/**Given game id check wether game is over
 * @param gameId id of game you want to check
 * @returns boolean of wether game is checkmate or not
 */
export const isGameOver = async (gameId: string): Promise<boolean | null> => {
  const game = await getGame(gameId);
  if (!game) return null;
  const { fen } = game;
  const chessGame = new Chess(fen);
  return chessGame.isGameOver();
};
/**Given game id check wether game is checkmate
 * @param gameId id of game you want to check
 * @returns boolean of wether game is checkmate or not
 */
export const isCheckmate = async (gameId: string): Promise<boolean | null> => {
  const game = await getGame(gameId);
  if (!game) return null;
  const { fen } = game;
  const chessGame = new Chess(fen);
  return chessGame.isCheckmate();
};
/**Given game id check wether game is draw
 * @param gameId id of game you want to check
 * @returns boolean of wether game is drawn
 */
export const isDraw = async (gameId: string): Promise<boolean | null> => {
  const game = await getGame(gameId);
  if (!game) return null;
  const { fen } = game;
  const chessGame = new Chess(fen);
  return chessGame.isDraw();
};

/**Given gameId and playerId checks wether it is the player's turn
 *@param gameId gameId of game you want to check
 *@param playerId playerId of player you want to check
 *@returns Boolan of wether the user is in game or not
 */
export const isUserTurn = async (
  gameId: string,
  playerId: string,
): Promise<boolean> => {
  const query: FilterQuery<GameInterface> = {
    _id: gameId,
    status: Status.InProgress,
    $or: [{ player1: playerId }, { player2: playerId }],
    playerTurn: playerId,
  };
  const game = await GameModel.exists(query);
  if (!game) return false;
  return true;
};

export const Turn = async (gameId: string): Promise<Color | null> => {
  const game = await getGame(gameId);
  if (!game) return null;
  const { fen } = game;
  const chessGame = new Chess(fen);
  return chessGame.turn();
};

export const userColor = async (
  gameId: string,
  userId: string,
): Promise<Color | null> => {
  const game = await getGame(gameId);
  if (!game) return null;
  const { playerWhite, playerBlack } = game;
  if (playerWhite.equals(userId)) return "w";
  else if (playerBlack.equals(userId)) return "b";
  return null;
};
