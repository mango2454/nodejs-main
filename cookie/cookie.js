const http = require('http');

http.createServer((req, res) => {
    console.log(req.url, req.headers.cookie);
    res.writeHead(200, {'set-cookie': 'mycookie=test'})
    res.end('Hello Cookie')
}).listen(8081, () => {
    console.log('http://localhost:8081')
})