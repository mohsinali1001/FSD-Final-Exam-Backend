import { describe, it, expect } from "vitest";
import request from "supertest";
import app from "../../app.js";

describe("Backend API Tests", () => {
  it("should return successful health status", async () => {
    const response = await request(app).get("/api/v1/health");

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.data.status).toBe("healthy");
  });

  it("should return 404 for an unknown route", async () => {
    const response = await request(app).get("/api/v1/unknown");

    expect(response.status).toBe(404);
    expect(response.body.success).toBe(false);
  });

  it("should reject unauthenticated record creation", async () => {
    const response = await request(app)
      .post("/api/v1/records")
      .send({
        title: "",
        status: "active",
      });

    expect(response.status).toBe(401);
    expect(response.body.success).toBe(false);
  });

  it("should reject unauthenticated requests with invalid record data", async () => {
    const response = await request(app)
      .post("/api/v1/records")
      .send({
        title: "Test Record",
        status: "invalid",
      });

    expect(response.status).toBe(401);
    expect(response.body.success).toBe(false);
  });
});