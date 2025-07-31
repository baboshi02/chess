import { isInGame } from "../../services/game.services";
import authenticationMiddleWare from "../../middleware/authentication";
import createApp from "../../app";
import request from "supertest";

jest.mock("../../services/user.service");
jest.mock("../../middleware/authentication");
describe("Post /games", () => {
  const app = createApp();
  const authenticationMiddlewareMock = authenticationMiddleWare as jest.Mock;
  const isInGameMock = isInGame as jest.Mock;
  beforeEach(() => {
    authenticationMiddlewareMock.mockReset();
    isInGameMock.mockReset();
    authenticationMiddlewareMock.mockImplementation((req, res, next) => {
      (req as any).userId = "10";
      next();
    });
    isInGameMock.mockResolvedValue(false);
  });
  it("should return 401 cause user is not authenticated ", async () => {
    authenticationMiddlewareMock.mockImplementationOnce((req, res, next) => {
      res.status(401).json({ message: "not authenticated" });
    });
    const response = await request(app).post("/games");
    expect(response.status).toBe(401);
    expect(authenticationMiddlewareMock).toHaveBeenCalledTimes(1);
    expect(isInGameMock).toHaveBeenCalledTimes(0);
  });
  it("should return 201 if payload is given", async () => {
    const response = await request(app).post("/games");
    expect(response.status).toBe(201);
    expect(authenticationMiddlewareMock).toHaveBeenCalledTimes(1);
    expect(isInGameMock).toHaveBeenCalledTimes(1);
  });
  it("should return 409 if user is already joined in a game ", async () => {
    isInGameMock.mockResolvedValueOnce(true);
    const response = await request(app).post("/games");
    expect(response.status).toBe(409);
    expect(authenticationMiddlewareMock).toHaveBeenCalledTimes(1);
    expect(isInGameMock).toHaveBeenCalledTimes(1);
  });
});
