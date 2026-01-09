const express = require("express");
const { nanoid } = require("nanoid");
const Url = require("../models/Url");

const router = express.Router();

router.post("/shorten", async (req, res) => {
  const { urls } = req.body;

  if (!Array.isArray(urls) || urls.length > 5)
    return res.status(400).json({ message: "Max 5 URLs allowed" });

  const result = [];

  for (let originalUrl of urls) {
    const shortId = nanoid(6);
    await Url.create({ originalUrl, shortId });
    result.push({
      originalUrl,
      shortUrl: `http://localhost:5000/${shortId}`
    });
  }

  res.json(result);
});

router.get("/:shortId", async (req, res) => {
  const url = await Url.findOne({ shortId: req.params.shortId });
  if (!url) return res.send("URL not found");
  res.redirect(url.originalUrl);
});

module.exports = router;
