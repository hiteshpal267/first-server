const http = require("http");
// const fs = require("fs");

const validHTMLPage = ` <!DOCTYPE html>
<html>
<head>
    <title>Node JS Test</title>
</head>
<body>
    <h1>Welcome to Node JS</h1>
    <p>Node JS is a JavaScript runtime.</p>
</body>
</html>
`;

const server = http.createServer((req, res) => {
  if (req.url === "/") {
    if (req.method === "GET") {
      res.writeHead(200, {
        "Content-type": "text/html",
      });
      //   res.write("Hello world");
      res.write(validHTMLPage);
      res.end();
    } else if (req.method === "POST") {
      res.write("Hello world POST");
      res.end();
    } else if (req.method === "PUT") {
      res.write("Hello world PUT");
      res.end();
    } else {
      res.write("Method not allowed");
      res.end();
    }
  } else if (req.url === "/home") {
    res.write("Welcome to Home page");
    res.end();
  } else if (req.url === "/about") {
    res.write("Welcome to About Page");
    res.end();
  } else {
    res.write("Page not found");
    res.end();
  }
});

server.listen(3030, () => {
  console.log("Server is listening on the port 3030");
});
