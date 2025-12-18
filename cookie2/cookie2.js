const http = require("http");
const fs = require("fs").promises;
const path = require("path");

/**
 * 쿠키 파싱 (안전 버전)
 */
const parseCookie = (cookie = "") =>
  cookie
    .split(";")
    .map((v) => v.split("="))
    .reduce((acc, [key, value]) => {
      if (!key || value === undefined) return acc;
      acc[key.trim()] = decodeURIComponent(value);
      return acc;
    }, {});

http
  .createServer(async (req, res) => {
    try {
      const cookies = parseCookie(req.headers.cookie);

      // ===== 로그인 =====
      if (req.url.startsWith("/login")) {
        const url = new URL(req.url, "http://localhost:8084");
        const name = url.searchParams.get("name");

        // 🔴 name 없으면 차단 (null 방지)
        if (!name) {
          res.writeHead(400, { "Content-Type": "text/plain; charset=utf-8" });
          return res.end("name 파라미터가 필요합니다");
        }

        const expires = new Date();
        expires.setMinutes(expires.getMinutes() + 5);

        res.writeHead(302, {
          Location: "/",
          "Set-Cookie": `name=${encodeURIComponent(
            name
          )}; Expires=${expires.toUTCString()}; HttpOnly; Path=/`,
        });
        return res.end();
      }

      // ===== 로그인 된 상태 =====
      if (cookies.name) {
        res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
        return res.end(`${cookies.name}님 안녕하세요`);
      }

      // ===== 로그인 안 된 상태 → HTML 제공 =====
      const data = await fs.readFile(path.join(__dirname, "index.html"));
      res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
      res.end(data);
    } catch (error) {
      console.error(error);
      res.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
      res.end(error.message);
    }
  })
  .listen(8084, () => {
    console.log("http://localhost:8084");
  });
