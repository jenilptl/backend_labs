const http = require("http")

const server = http.createServer((req, res) => {
    if (req.url === "/" && req.method === "GET") {
        res.end("hello world")
    }
})

server.listen(3000, () => {
    console.log("Server running on port 3000")
})
