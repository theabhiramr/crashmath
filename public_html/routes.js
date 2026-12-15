const express = require("express");
const axios = require("axios");

const router = express.Router();

const WOLFRAM_APP_ID = "our_wolfram_alpha_app_id"; // Replace with our Wolfram Alpha App ID

router.get("/query", async (req, res) => {
  const query = req.query.q;

  if (!query) {
    return res.status(400).json({
      error: "Missing query parameter",
    });
  }

  try {
    const response = await axios.get(
      `https://api.wolframalpha.com/v2/query?input=${encodeURIComponent(
        query
      )}&format=plaintext&output=JSON&appid=${WOLFRAM_APP_ID}`
    );

    if (response.data.queryresult.success) {
      res.status(200).json(response.data.queryresult.pods);
    } else {
      res.status(400).json({
        error: "Wolfram Alpha could not process the query",
      });
    }
  } catch (error) {
    res.status(500).json({
      error: "Error calling Wolfram Alpha API",
    });
  }
});

module.exports = router;
