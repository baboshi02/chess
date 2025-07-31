import { createGame, joinGame } from "../../services/game.services";
import { GameModel } from "../../models/game";
jest.mock("../../models/game");
describe("Testing create Game function", () => {
  const mock_game = { _id: "1", player1: "10" };
  const mockedCreate = GameModel.create as jest.Mock;
  beforeEach(() => {
    mockedCreate.mockClear();
    mockedCreate.mockResolvedValue(mock_game);
  });
  it("should create game successfully and return its id ", async () => {
    const game = await createGame(mock_game._id);
    expect(game).toEqual(mock_game);
    expect(mockedCreate).toHaveBeenCalledTimes(1);
  });
});

describe("Testing join game function", () => {
  const mock_game = { _id: "1", player1: "10" };
  const player2Id = "123123123123123123123123";
  const updatedGame = { ...mock_game, player2: player2Id };
  const mockedFindById = GameModel.findById as jest.Mock;
  const mockUpdateOne = GameModel.updateOne as jest.Mock;
  beforeEach(() => {
    mockedFindById.mockClear();
    mockUpdateOne.mockClear();
    mockedFindById.mockResolvedValue(mock_game);
    mockUpdateOne.mockImplementation(async (fields) => fields);
  });
  it("should throw error if game not found", async () => {
    mockedFindById.mockResolvedValueOnce(null);
    expect(
      async () => await joinGame(mock_game._id, player2Id),
    ).rejects.toThrow();
  });
  it("should return gameId if game is found", async () => {
    const response = await joinGame(mock_game._id, player2Id);
    expect(response).toEqual(player2Id);
  });
});
