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

const session = {};

http.createServer(async (req, res) => {
          const cookies = parseCookie(req.headers.cookie);
          // ===== 로그인 =====
          if (req.url.startsWith("/login")) {
            const url = new URL(req.url, "http://localhost:8085");
            const name = url.searchParams.get("name");


            const expires = new Date();
            expires.setMinutes(expires.getMinutes() + 5);
            const uniqueInt = Date.now();
            session[uniqueInt] ={
                name,
                expires
            };

            res.writeHead(302, {
              Location: "/",
              "Set-Cookie": `session=${uniqueInt}; Expires=${expires.toUTCString()}; HttpOnly; Path=/`,
            });
            return res.end();
          } else if( cookies.session && session[cookies.session].expires > new Date()){
            res.writeHead(200, {
                "Content-Type": "text/plain; charset=utf-8",
            });
            res.end(`${session[cookies.session].name}님 환영합니다`);
          }else {
            try {
                const data =  await fs.readFile(path.join(__dirname, 'index.html'))
                res.writeHead(200, {'Content-Type': 'text/html; charset=utf-8'});
                res.end(data)
            } catch (error) {
                res.writeHead(200, {
                  "Content-Type": "text/plain; charset=utf-8",
                });
                res.end(error.message);
            }
          }
}).listen(8085, () => {
    console.log('http://localhost:8085')
})
