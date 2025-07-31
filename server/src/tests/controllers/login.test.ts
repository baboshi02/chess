import { getUser } from "../../services/user.services";
import request from "supertest";
import createApp from "../../app";
jest.mock("../../services/user.services");

describe("POST /login", () => {
  const app = createApp();
  const custom_user = { email: "ahmed", password: "mohammed" };
  const loginRequst = () => request(app).post("/login");
  beforeEach(() => {
    jest.clearAllMocks();
  });
  it("should  return correct values if values are correctly ", async () => {
    (getUser as jest.Mock).mockResolvedValue(custom_user);
    const response = await loginRequst().send(custom_user);
    expect(response.status).toBe(200);
    expect(response.body["message"]).toBe("Logged in successfully");
  });
  it("should return error if fields are error", async () => {
    (getUser as jest.Mock).mockResolvedValue(null);
    const response = await loginRequst().send(custom_user);
    expect(response.status).toBe(400);
  });
  it("should return error if no body is sent", async () => {
    const response = await loginRequst();
    expect(response.status).toBe(400);
  });
});
