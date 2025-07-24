import createApp from "../app";
import request from "supertest";
import authenticationMiddleWare from "../middleware/authentication";
import { getJoinedGames } from "../models/game";

jest.mock("../models/game");
jest.mock("../middleware/authentication", () => ({
  __esModule: true,
  default: jest.fn((req, res, next) => {
    (req as any).userId = "1";
    next();
  }),
}));

describe("GET /games", () => {
  const app = createApp();
  const mockGames = ["game1", "game2"];
  const mockAuthMiddleware = authenticationMiddleWare as jest.Mock;
  const mockGetJoinedGames = getJoinedGames as jest.Mock;
  beforeEach(() => {
    mockAuthMiddleware.mockClear();
    mockAuthMiddleware.mockImplementation((req, res, next) => {
      (req as any).userId = "default-mock-user-id";
      next();
    });
    mockGetJoinedGames.mockResolvedValue(mockGames);
  });
  it("should return 401 because I didn't provide a token (simulating auth failure)", async () => {
    mockAuthMiddleware.mockImplementationOnce((req, res, next) => {
      res.status(401).json({ message: "Mocked Unauthorized" });
    });
    const response = await request(app).get("/games");
    expect(response.status).toBe(401);
    expect(mockAuthMiddleware).toHaveBeenCalledTimes(1); // Verify it was called
  });
  it("Should return correct value of passed with right middleware", async () => {
    const response = await request(app).get("/games");
    expect(response.status).toBe(200);
    expect(response.body).toEqual(mockGames);
  });
  it("Should return an empty array if authentication is right but no user Found", async () => {
    mockGetJoinedGames.mockResolvedValueOnce({});
    const response = await request(app).get("/games");
    expect(response.status).toBe(200);
    expect(response.body).toEqual([]);
  });
});
