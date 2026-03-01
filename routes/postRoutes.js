const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
  res.send("hello world from Posts");
});

router.post("/", (req, res) => {
  res.send("Got a POST request from a Posts");
});

// Express Router

module.exports = router;
