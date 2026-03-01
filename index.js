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

function middlewareToAddHelloWorldText(req, res, next) {
  res.customData = "This is addeed using middleware\n";
  next();
}

function authenticate(req, res, next) {
  // write code  for authentication that will always failed
  res.statusCode = 401;
  res.write("Authentication failed\n");
  res.end();
}



app.use("/users", middlewareToAddHelloWorldText, userRoutes);
app.use("/posts", authenticate, middlewareToAddHelloWorldText, postRoutes);

app.listen(3030, () => {
  console.log("server is running on http:localhost:3030");
});
