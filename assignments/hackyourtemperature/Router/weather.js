import express from "express";
import keys from "../source/keys.js";
export const router = express.Router();
import fetch from "node-fetch";

router.get("/", (req, res) => {
  res.render("home", {
    welcomeMessage: "hello discover weather for any city you want",
  });
});
router.post("/", async (req, res) => {
  const { cityName } = req.body;
  if (!cityName) {
    res.status(400).render("home", { errorMessage: "City is required" });
  }
  const URL = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${keys.API_KEY}&units=metric`;
  try {
    const response = await fetch(URL);

    const data = await response.json();
    res.render("weatherShow", { data });
  } catch (err) {
    console.error(
      `faild fetch data weather err fetchApi ${response.statusText} ${response.status}`
    );
    res.status(500).render("home", { errorMessage: "City is not found!" });
  }
});
