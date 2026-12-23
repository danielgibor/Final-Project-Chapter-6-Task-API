const tasks = [
    {
        "id": 1,
        "title": "Learn HTTP",
        "Completed": false
    },
    {
        "id": 2,
        "title": "Learn HTML",
        "Completed": true
    },
    {
        "id": 3,
        "title": "Learn CSS",
        "Completed": true
    }
];

const http = require("http");

const server = http.createServer((request, response) => {
    if (request.method==="GET" && request.url==="/api/tasks"){
        response.statusCode = 200;
        response.setHeader("Content-Type", "application/json");
        response.end(JSON.stringify(tasks));
        return;
    }
    response.statusCode = 404;
    response.end("Not Found");
});

server.listen(3000);