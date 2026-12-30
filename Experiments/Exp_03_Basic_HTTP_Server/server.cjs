// Create your own server using HTTP module
const http = require("http");

const PORT = Number(process.env.PORT) || 8000;

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
  res.end("Hello World!");
});

server.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
