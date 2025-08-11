import express from "express";
import app from "../app";
import request from "supertest";

describe("Get /weather", () => {
  it("should return hello world", async () => {
    const response = await request(app).get("/weather");
    expect(response.status).toBe(200);
    expect(response.text).toContain(
      "hello discover weather for any city you want"
    );
  });
  it("should return the city name in respons", async () => {
    const response = await request(app)
      .post("/weather")
      .send({ cityName: "Amsterdam" });

    expect(response.status).toBe(200);
    expect(response.text).toContain("Amsterdam");
  });
  it("should return 400 if city is missing", async () => {
    const response = await request(app).post("/weather").send({});

    expect(response.status).toBe(400);
    expect(response.text).toContain("City is required");
  });
});
