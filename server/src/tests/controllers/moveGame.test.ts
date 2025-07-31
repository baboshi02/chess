import createApp from "../../app";
import request from "supertest";
import authenticationMiddleWare from "../../middleware/authentication";
import { getGame } from "../../services/game.services";
import { DEFAULT_POSITION } from "chess.js";

jest.mock("../../middleware/authentication");
jest.mock("../../services/game.services");

describe("Testing POST /games/:gameId/move", () => {
  const user1 = { id: "1", name: "Ahmed" };
  const game1 = { fen: DEFAULT_POSITION, player1: user1.name };
  const gameId = "10";
  const app = createApp();
  const endpoint = `/games/${gameId}/move`;

  const authenticationMiddleWareMock = authenticationMiddleWare as jest.Mock;
  const getGameMock = getGame as jest.Mock;
  beforeEach(() => {
    authenticationMiddleWareMock.mockClear();
    getGameMock.mockClear();
    authenticationMiddleWareMock.mockImplementation((req, res, next) => {
      (req as any).userId = user1.id;
      req.app.set("io", { emit: () => {} });
      next();
    });
    getGameMock.mockResolvedValue({ game1 });
  });
  it("should return 401 if user is not authorized", async () => {
    authenticationMiddleWareMock.mockImplementationOnce((req, res, next) => {
      res.status(401).json({ message: "User not authenticated" });
    });
    const response = await request(app).post(endpoint);
    expect(response.status).toBe(401);
    expect(authenticationMiddleWareMock).toHaveBeenCalledTimes(1);
  });
  it("should return 400 if no body payload is sent", async () => {
    const response = await request(app).post(endpoint);
    expect(response.status).toBe(400);
    expect(authenticationMiddleWareMock).toHaveBeenCalledTimes(1);
  });
  it("Must return 404 if game is not found", async () => {
    getGameMock.mockResolvedValueOnce(null);
    const response = await request(app).post(endpoint).send({ move: "e4" });
    expect(response.status).toBe(404);
    expect(getGameMock).toHaveBeenCalledTimes(1);
    expect(authenticationMiddleWareMock).toHaveBeenCalledTimes(1);
  });
  it("should return 400 if payload is sent but not no move has been sent", async () => {
    const response = await request(app).post(endpoint).send({ joks: "e4" });
    expect(response.status).toBe(400);
    expect(authenticationMiddleWareMock).toHaveBeenCalledTimes(1);
  });
  it("should return 400 if invalid move was sent", async () => {
    const response = await request(app).post(endpoint).send({ move: "f8" });
    expect(response.status).toBe(400);
    expect(authenticationMiddleWareMock).toHaveBeenCalledTimes(1);
  });
  it("should return 200 if move is valid", async () => {
    const response = await request(app).post(endpoint).send({ move: "e4" });
    expect(response.status).toBe(200);
    expect(authenticationMiddleWareMock).toHaveBeenCalledTimes(1);
  });
});
