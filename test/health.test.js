import request from "supertest";
import { app } from "../src/server.js";

describe("GET /health", () => {
  test("returns 200 and health message", async () => {
    const res = await request(app).get("/health");

    expect(res.status).toBe(200);
    expect(res.headers["content-type"]).toMatch(/application\/json/);
    expect(res.body).toEqual({ msg: "Server is health" });
  });

  test("returns 404 for an unknown route", async () => {
    const res = await request(app).get("/unknown");

    expect(res.status).toBe(404);
  });
});
