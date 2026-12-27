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
    if (request.method==="GET" && (request.url.startsWith("/api/tasks") || request.url.startsWith("/api/tasks?"))){
        const url = new URL(request.url, 'http://localhost:3000');
        const completed = url.searchParams.get("completed");
        if (completed!==null){
            if (!["true", "false"].includes(completed)){
                response.statusCode = 400;
                response.end("Invalid Completed Value");
                return;
            }
            const filteredTasks = tasks.filter(task => task.Completed === (completed==="true"));
            response.statusCode = 200;
            response.setHeader("Content-Type", "application/json");
            response.end(JSON.stringify(filteredTasks));
            return;
        }
        response.statusCode = 200;
        response.setHeader("Content-Type", "application/json");
        response.end(JSON.stringify(tasks));
        return;
    }
    if (request.method==="GET" && request.url.startsWith("/api/tasks/")) {
        const id = Number(request.url.split("/")[3]);
        const task = tasks.find((task) => task.id === id);
        if (task) {
            response.statusCode = 200;
            response.setHeader("Content-Type", "application/json");
            response.end(JSON.stringify(task));
            return;
        }
    }
  if (request.method==="POST" && request.url==="/api/tasks"){
    let body = ""
    request.on("data", (chunk) => {
        body += chunk;
    });
    request.on("end", () => {
        try{
            const data = JSON.parse(body);
            if (typeof data.title !== "string" || !(data.title.trim())){
                response.statusCode = 400;
                response.end("Title is required");
                return;
            }
            const newTask = {
                "id": tasks.length + 1,
               "title": data.title,
                "Completed": false
            };
            tasks.push(newTask);
            response.statusCode = 201;
            response.setHeader("Content-Type", "application/json");
            response.end(JSON.stringify(newTask));
        } catch {
            response.statusCode = 400;
            response.end("Invalid JSON");
        }
    });
    return;
  }
  if (request.method==="PATCH" && request.url.startsWith("/api/tasks/")){
    const id = Number(request.url.split("/")[3]);
    const task = tasks.find(task => task.id===id);
    if (!task){
        response.statusCode = 404;
        response.end("Not Found");
        return;
    }
    let body = "";
    request.on("data", (chunk) => {
        body += chunk;
    });
    request.on("end", () => {
        try{
            const data = JSON.parse(body);
            if (data.title !== undefined){
                if (typeof data.title !== "string" || !(data.title.trim())){
                    response.statusCode = 400;
                    response.end("Invalid title");
                    return;
                }
            }
            if (data.Completed !== undefined){
                if (typeof data.Completed !== "boolean"){
                    response.statusCode = 400;
                    response.end("Invalid Completed");
                    return;
                }
            }
            if (data.title !== undefined){
                task.title = data.title;
            }
            if (data.Completed !== undefined){
                task.Completed = data.Completed;
            }
            response.statusCode = 200;
            response.setHeader("Content-Type", "application/json");
            response.end(JSON.stringify(task));
        } catch {
            response.statusCode = 400;
            response.end("Invalid JSON");
        }
    });
    return;
  }
    if (request.method === "DELETE" && request.url.startsWith("/api/tasks/")) {
        const id = Number(request.url.split("/")[3]);
        const index = tasks.findIndex(task => task.id === id);
        if (index === -1) {
            response.statusCode = 404;
            response.end("Not Found");
            return;
        }
        tasks.splice(index, 1);
        response.statusCode = 204;
        response.end();
        return;
    }
    if (request.method === "GET" && request.url==="/"){
        response.statusCode = 200;
        response.setHeader("Content-Type", "text/html; charset=utf-8");
        response.end(`
            <!DOCTYPE html>
            <html lang="en">
            <head>
              <meta charset="UTF-8">
              <meta name="viewport" content="width=device-width, initial-scale=1.0">
              <title>Task API</title>
            </head>
            <body>
              <h1>Hello, World!</h1>
            </body>
            </html>    
            `);
        return;
    }
    response.statusCode = 404;
    response.end("Not Found");
});

server.listen(3000);


