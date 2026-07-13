const http = require("http");

const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "application/json");

  if (req.url === "/api/health") {
    res.end(JSON.stringify({ status: "ok", time: new Date().toISOString() }));
  } else if (req.url.startsWith("/api/greet")) {
    const name =
      new URL(req.url, `http://${req.headers.host}`).searchParams.get("name") ||
      "stranger";
    res.end(JSON.stringify({ message: `Hello, ${name}!` }));
  } else {
    res.statusCode = 404;
    res.end(JSON.stringify({ error: "Not found" }));
  }
});

server.listen(3000, ()=> console.log('Server running at http://localhost:3000'));