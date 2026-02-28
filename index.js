const http = require("http");
// const fs = require("fs");

const server = http.createServer((req, res) => {
  console.log("Got a new request");
  res.write("Hello world");
  res.end();
});

server.listen(3030, () => {
  console.log("Server is listening on the port 3030");
});
