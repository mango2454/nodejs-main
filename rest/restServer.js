const http = require("http");
const fs = require("fs").promises;
const path = require("path");

const users = {}; // ⭐ 반드시 필요

http
  .createServer(async (req, res) => {
    try {
      console.log(req.method, req.url);

      // ===== GET =====
      if (req.method === "GET") {
        if (req.url === "/") {
          const data = await fs.readFile(
            path.join(__dirname, "restFront.html")
          );
          res.writeHead(200, {
            "Content-Type": "text/html; charset=utf-8",
          });
          return res.end(data);
        } else if (req.url === "/about") {
          const data = await fs.readFile(path.join(__dirname, "about.html"));
          res.writeHead(200, {
            "Content-Type": "text/html; charset=utf-8",
          });
          return res.end(data);
        } else if (req.url === "/user") {
          res.writeHead(200, {
            "Content-Type": "application/json; charset=utf-8",
          });
          return res.end(JSON.stringify(users));
        }

        // 정적 파일(js, css)
        try {
          const data = await fs.readFile(path.join(__dirname, req.url));
          return res.end(data);
        } catch (err) {}

        res.writeHead(404);
        return res.end("NOT FOUND");
      }

      // ===== POST =====
      if (req.method === "POST" && req.url === "/user") {
        let body = "";
        req.on("data", (data) => {
          body += data;
        });
        return req.on("end", () => {
          const { name } = JSON.parse(body);
          const id = Date.now();
          users[id] = name;

          res.writeHead(201, {
            "Content-Type": "text/plain; charset=utf-8",
          });
          res.end("등록 성공");
        });
      }

      // ===== PUT =====
      if (req.method === "PUT" && req.url.startsWith("/user/")) {
        const id = req.url.split("/")[2];
        let body = "";
        req.on("data", (data) => {
          body += data;
        });
        return req.on("end", () => {
          users[id] = JSON.parse(body).name;
          res.writeHead(200, {
            "Content-Type": "application/json; charset=utf-8",
          });
          res.end(JSON.stringify(users));
        });
      }

      // ===== DELETE =====
      if (req.method === "DELETE" && req.url.startsWith("/user/")) {
        const id = req.url.split("/")[2];
        delete users[id];
        res.writeHead(200, {
          "Content-Type": "application/json; charset=utf-8",
        });
        return res.end(JSON.stringify(users));
      }

      res.writeHead(404);
      res.end("NOT FOUND");
    } catch (err) {
      console.error(err);
      res.writeHead(500, {
        "Content-Type": "text/plain; charset=utf-8",
      });
      res.end(err.message);
    }
  })
  .listen(8081, () => {
    console.log("http://localhost:8081");
  });
