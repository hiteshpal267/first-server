const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
  res.send(res.customData +  "hello world from Users");
});

router.post("/", (req, res) => {
  res.send("Got a POST request from a Users");
});

// Express Router
module.exports = router;
