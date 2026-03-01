const express = require("express");
const app = express();

const userRoutes = require("./routes/userRoutes");
const postRoutes = require("./routes/postRoutes");

// app.get("/", (req, res) => {
//   res.send("Hello World");
// });

// app.post("/", (req, res) => {
//   res.send("Got a POST request");
// });

// app.get("/users", (req, res) => {
//   res.send("Hello Users");
// });

app.use("/users", userRoutes);
app.use("/posts", postRoutes);

app.listen(3030, () => {
  console.log("server is running on http:localhost:3030");
});
