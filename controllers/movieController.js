const axios = require("axios");

const BASE_URL = "http://www.omdbapi.com/";

async function searchMovies(req, res) {
  const { title } = req.query;

  if (!title) {
    return res.status(400).json({
      error: "Title query parameter is required"
    });
  }

  try {
    const response = await axios.get(BASE_URL, {
      params: {
        s: title,
        apikey: process.env.OMDB_API_KEY
      }
    });

    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch data from OMDb API" });
  }
}

async function getMovieDetails(req, res) {
  const { id } = req.params;

  try {
    const response = await axios.get(BASE_URL, {
      params: {
        i: id,
        apikey: process.env.OMDB_API_KEY
      }
    });

    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch movie details" });
  }
}

module.exports = { searchMovies, getMovieDetails };
