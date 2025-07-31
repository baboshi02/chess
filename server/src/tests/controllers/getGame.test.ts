import createApp from "../../app";
import request from "supertest";
import authenticationMiddleWare from "../../middleware/authentication";
import {
  getAllGames,
  getAvailableGames,
  getJoinedGames,
} from "../../services/game.services";

jest.mock("../../services/game.services");
jest.mock("../../middleware/authentication", () => ({
  __esModule: true,
  default: jest.fn((req, res, next) => {
    (req as any).userId = "1";
    next();
  }),
}));

const notAuthorizedDescription =
  "should return 401 because I didn't provide a token (simulating auth failure)";
const authoriezedAndFoundDescription =
  "Should return correct value of passed with right middleware";
const authorizerdAndNotFoundDescription =
  "Should return an empty array if authentication is right but no user Found";
describe("GET /games/joined", () => {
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
  it(notAuthorizedDescription, async () => {
    mockAuthMiddleware.mockImplementationOnce((req, res, next) => {
      res.status(401).json({ message: "Mocked Unauthorized" });
    });

    const response = await request(app).get("/games/joined");
    expect(response.status).toBe(401);
    expect(mockAuthMiddleware).toHaveBeenCalledTimes(1); // Verify it was called
  });
  it(authoriezedAndFoundDescription, async () => {
    const response = await request(app).get("/games/joined");
    expect(response.status).toBe(200);
    expect(response.body).toEqual(mockGames);
  });
  it(authorizerdAndNotFoundDescription, async () => {
    mockGetJoinedGames.mockResolvedValueOnce({});
    const response = await request(app).get("/games/joined");
    expect(response.status).toBe(200);
    expect(response.body).toEqual([]);
  });
});

describe("GET /games/availble", () => {
  const app = createApp();
  const mockGames = ["game1", "game2", "game3"];
  const mockAuthMiddleware = authenticationMiddleWare as jest.Mock;
  const mockGetAvailableGames = getAvailableGames as jest.Mock;
  beforeEach(() => {
    mockAuthMiddleware.mockClear();
    mockGetAvailableGames.mockClear();
    mockAuthMiddleware.mockImplementation((req, res, next) => {
      (req as any).userId = "default-mock-user-id";
      next();
    });
    mockGetAvailableGames.mockResolvedValue(mockGames);
  });
  it(notAuthorizedDescription, async () => {
    mockAuthMiddleware.mockImplementationOnce((req, res, next) => {
      res.status(401).json({ message: "Mocked Unauthorized" });
    });
    const response = await request(app).get("/games/available");
    expect(response.status).toBe(401);
    expect(mockAuthMiddleware).toHaveBeenCalledTimes(1);
  });
  it(authoriezedAndFoundDescription, async () => {
    const response = await request(app).get("/games/available");
    expect(response.status).toBe(200);
    expect(response.body).toEqual(mockGames);
    expect(mockAuthMiddleware).toHaveBeenCalledTimes(1);
    expect(mockGetAvailableGames).toHaveBeenCalledTimes(1);
  });
  it(authorizerdAndNotFoundDescription, async () => {
    mockGetAvailableGames.mockResolvedValueOnce([]);
    const response = await request(app).get("/games/available");
    expect(response.status).toBe(200);
    expect(response.body).toEqual([]);
    expect(mockAuthMiddleware).toHaveBeenCalledTimes(1);
    expect(mockGetAvailableGames).toHaveBeenCalledTimes(1);
  });
});

describe("GET /games/all", () => {
  const app = createApp();
  const mockGames = ["game1", "game2", "game3"];
  const mockAuthMiddleware = authenticationMiddleWare as jest.Mock;
  const mockGetAllGames = getAllGames as jest.Mock;
  beforeEach(() => {
    mockAuthMiddleware.mockClear();
    mockGetAllGames.mockClear();
    mockAuthMiddleware.mockImplementation((req, res, next) => {
      (req as any).userId = "default-mock-user-id";
      next();
    });
    mockGetAllGames.mockResolvedValue(mockGames);
  });
  it(notAuthorizedDescription, async () => {
    mockAuthMiddleware.mockImplementationOnce((req, res, next) => {
      res.status(401).json({ message: "Mocked Unauthorized" });
    });
    const response = await request(app).get("/games/all");
    expect(response.status).toBe(401);
    expect(mockAuthMiddleware).toHaveBeenCalledTimes(1);
  });
  it(authoriezedAndFoundDescription, async () => {
    const response = await request(app).get("/games/all");
    expect(response.status).toBe(200);
    expect(response.body).toEqual(mockGames);
    expect(mockAuthMiddleware).toHaveBeenCalledTimes(1);
    expect(mockGetAllGames).toHaveBeenCalledTimes(1);
  });
  it(authorizerdAndNotFoundDescription, async () => {
    mockGetAllGames.mockResolvedValueOnce([]);
    const response = await request(app).get("/games/all");
    expect(response.status).toBe(200);
    expect(response.body).toEqual([]);
    expect(mockAuthMiddleware).toHaveBeenCalledTimes(1);
    expect(mockGetAllGames).toHaveBeenCalledTimes(1);
  });
});
