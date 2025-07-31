import {} from "jest";
import createApp from "../../app";
import { createUser, userExists } from "../../services/user.services";
import request from "supertest";

jest.mock("../../services/user.services");
describe("POST /signin", () => {
  const app = createApp();
  const example_payload = {
    userName: "Ahmed",
    email: "drhameid@yahoo.com",
    password: "ahmedaa02",
  };
  (createUser as jest.Mock).mockResolvedValue(example_payload);
  it("Should respond  with 201 status code with right payload", async () => {
    const response = await request(app).post("/signin").send(example_payload);
    expect(response.status).toBe(201);
  });
  it("Should respond with 400 with bad payload", async () => {
    const badPayloadMessage =
      "Provide valid body: {password,email,firstName,lastName}";
    const response1 = await request(app).post("/signin").send("");
    const response2 = await request(app).post("/signin").send({});
    const response3 = await request(app)
      .post("/signin")
      .send({ animal: "monkey" });
    const response4 = await request(app)
      .post("/signin")
      .send({ bird: "parrot" });
    expect(response1.status).toBe(400);
    expect(response1.body["message"]).toBe(badPayloadMessage);
    expect(response2.status).toBe(400);
    expect(response2.body["message"]).toBe(badPayloadMessage);
    expect(response3.status).toBe(400);
    expect(response3.body["message"]).toBe(badPayloadMessage);
    expect(response4.status).toBe(400);
    expect(response4.body["message"]).toBe(badPayloadMessage);
  });
  it("Should respond with 400 if user signed in with used email ", async () => {
    const emailUsedMessage = "User already exits, change email or userName";
    (userExists as jest.Mock).mockResolvedValue(true);
    const response = await request(app).post("/signin").send(example_payload);
    expect(response.status).toBe(400);
    expect(response.body["message"]).toBe(emailUsedMessage);
  });
});
