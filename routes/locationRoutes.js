const express = require("express");
const router = express.Router();
const axios = require("axios");

// Get all countries
router.get("/countries", async (req, res) => {
  try {
    const response = await axios.get("https://countriesnow.space/api/v0.1/countries/positions");
    const countries = response.data.data.map(c => c.name);
    res.json(countries);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: "Failed to fetch countries" });
  }
});

// Get states of a country
router.get("/states/:country", async (req, res) => {
  try {
    const country = req.params.country;
    const response = await axios.post("https://countriesnow.space/api/v0.1/countries/states", { country });
    const states = response.data.data.states.map(s => s.name);
    res.json(states);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: "Failed to fetch states" });
  }
});

// Get cities of a state
router.get("/cities/:country/:state", async (req, res) => {
  try {
    const { country, state } = req.params;
    const response = await axios.post("https://countriesnow.space/api/v0.1/countries/state/cities", { country, state });
    const cities = response.data.data;
    res.json(cities);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: "Failed to fetch cities" });
  }
});

module.exports = router;
