const http = require("http");
const fs = require("fs");
const path = require("path");

const port = Number(process.env.PORT || 3000);
const staticDir = path.join(__dirname, "src", "static");

const contentTypes = {
    ".css": "text/css; charset=utf-8",
    ".html": "text/html; charset=utf-8",
};

function resolveStaticPath(urlPath) {
    const requestedPath = urlPath === "/" ? "/index.html" : urlPath;
    const decodedPath = decodeURIComponent(requestedPath.split("?")[0]);
    const filePath = path.normalize(path.join(staticDir, decodedPath));

    if (!filePath.startsWith(staticDir)) {
        return null;
    }

    return filePath;
}

const server = http.createServer((req, res) => {
    const filePath = resolveStaticPath(req.url || "/");

    if (!filePath) {
        res.writeHead(403, { "Content-Type": "text/plain; charset=utf-8" });
        res.end("Forbidden");
        return;
    }

    fs.readFile(filePath, (error, content) => {
        if (error) {
            res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
            res.end("Not Found");
            return;
        }

        const contentType = contentTypes[path.extname(filePath)] || "application/octet-stream";
        res.writeHead(200, { "Content-Type": contentType });
        res.end(content);
    });
});

server.listen(port, "0.0.0.0", () => {
    console.log(`Server running at http://localhost:${port}`);
});
