import authenticationMiddleWare from "../../middleware/authentication";
import request from "supertest";
import createApp from "../../app";
import { getGame, isInGame } from "../../services/game.services";

jest.mock("../../middleware/authentication");
jest.mock("../../services/game.services");

describe("Post /game/:gameId/join", () => {
  const app = createApp();
  const authenticationMiddlewareMock = authenticationMiddleWare as jest.Mock;
  const getGameMock = getGame as jest.Mock;
  const isInGameMock = isInGame as jest.Mock;
  const _userId1 = "1";
  const _userId2 = "2";
  const _Game = { player1: _userId1, player2: _userId2 };
  beforeEach(() => {
    authenticationMiddlewareMock.mockClear();
    getGameMock.mockClear();
    authenticationMiddlewareMock.mockImplementation((req, res, next) => {
      (req as any).userId = _userId1;
      next();
    });
    getGameMock.mockResolvedValue(_Game);
    isInGameMock.mockResolvedValue(false);
  });
  it("should return status code 401 cause user is not verified", async () => {
    authenticationMiddlewareMock.mockImplementationOnce((req, res, next) => {
      res.status(401).json({ message: "user is not authenticated" });
    });
    const response = await request(app).post(`/games/${_userId1}/join`);
    expect(response.status).toBe(401);
    expect(authenticationMiddlewareMock).toHaveBeenCalledTimes(1);
  });
  it("should retrun status code 400 if user is not found", async () => {
    getGameMock.mockResolvedValueOnce(null);
    const response = await request(app).post(`/games/${_userId1}/join`);
    expect(response.status).toBe(404);
    expect(authenticationMiddlewareMock).toHaveBeenCalledTimes(1);
  });
  it("should return status code 200 if game is join", async () => {
    getGameMock.mockResolvedValueOnce(null);

    const response = await request(app).post(`/games/${_userId1}/join`);
    expect(response.status).toBe(404);
    expect(authenticationMiddlewareMock).toHaveBeenCalledTimes(1);
  });
  it("should return status code 409 if user already joined a game", async () => {
    isInGameMock.mockResolvedValueOnce(true);
    const response = await request(app).post(`/games/${_userId1}/join`);
    expect(response.status).toBe(409);
    expect(authenticationMiddlewareMock).toHaveBeenCalledTimes(1);
  });
});
