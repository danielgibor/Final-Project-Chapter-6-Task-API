# API test example

## GET

curl.exe -i http://localhost:3000/api/tasks

HTTP/1.1 200 OK

Content-Type: application/json

Date: Thu, 24 Dec 2026 14:01:34 GMT

Connection: keep-alive

Keep-Alive: timeout=5

Content-Length: 142

[{"id":1,"title":"Learn HTTP","Completed":false},{"id":2,"title":"Learn HTML","Completed":true},{"id":3,"title":"Learn CSS","Completed":true}]

## POST

curl.exe -i -X POST http://localhost:3000/api/tasks -H "Content-Type: application/json" -d '{"title":"Learn TypeScript"}'

HTTP/1.1 201 Created

Content-Type: application/json

Date: Sun, 27 Dec 2026 11:04:03 GMT

Connection: keep-alive

Keep-Alive: timeout=5

Content-Length: 53

{"id":4,"title":"Learn TypeScript","Completed":false}

## PATCH

curl.exe -i -X PATCH http://localhost:3000/api/tasks/2 -H "Content-Type: application/json" -d '{"title":"Learn TypeScript"}'

HTTP/1.1 200 OK

Content-Type: application/json

Date: Sun, 27 Dec 2026 11:08:36 GMT

Connection: keep-alive

Keep-Alive: timeout=5

Content-Length: 52

{"id":2,"title":"Learn TypeScript","Completed":true}

## DELETE

curl.exe -i -X DELETE http://localhost:3000/api/tasks/2

Connection: keep-alive

Keep-Alive: timeout=5

## Unknown Task

curl.exe -i -X DELETE http://localhost:3000/api/tasks/22

HTTP/1.1 404 Not Found

Date: Sun, 27 Dec 2026 11:20:42 GMT

Connection: keep-alive

Keep-Alive: timeout=5

Content-Length: 9

Not Found

## Invalid JSON

curl.exe -i -X POST http://localhost:3000/api/tasks -H "Content-Type: application/json" -d '{"title":}'

HTTP/1.1 400 Bad Request

Date: Sun, 27 Dec 2026 11:22:57 GMT

Connection: keep-alive

Keep-Alive: timeout=5

Content-Length: 12

Invalid JSON

## Missing Title

curl.exe -i -X POST http://localhost:3000/api/tasks -H "Content-Type: application/json" -d '{"Completed":true}'

HTTP/1.1 400 Bad Request

Date: Sun, 27 Dec 2026 11:35:30 GMT

Connection: keep-alive

Keep-Alive: timeout=5

Content-Length: 17

Title is required

## Wrong Data Type

curl.exe -i -X POST http://localhost:3000/api/tasks -H 'Content-Type: application/json' -d '{"title":true}'

HTTP/1.1 400 Bad Request

Date: Sun, 27 Dec 2026 11:40:33 GMT

Connection: keep-alive

Keep-Alive: timeout=5

Content-Length: 17

Title is required

## Unsupported Route

curl.exe -i http://localhost:3000/api/task

HTTP/1.1 404 Not Found

Date: Sun, 27 Dec 2026 11:45:27 GMT

Connection: keep-alive

Keep-Alive: timeout=5

Content-Length: 9

Not Found

## Unsupported Method

curl.exe -i -X PUT http://localhost:3000/api/tasks -H 'Content-Type: application/json' -d '{"title":"Hahaha}'

HTTP/1.1 404 Not Found

Date: Sun, 27 Dec 2026 11:54:07 GMT

Connection: keep-alive

Keep-Alive: timeout=5

Content-Length: 9

Not Found


## What is the difference between a path parameter and a query parameter?

Example: /api/tasks/42 versus /api/tasks?completed=42

Path parameters identify a specific resource directly in the URL path, while query parameters filter a collection of resources.

## Personal Learning

### Option A - Express

Research why developers use Express instead of Node.js's built-in HTTP module.

1. What problem does the framework solve?

Express removes the repetitive setup code required when building a server with Node.js's built-in http module.

2. What does it abstract away?

Express hides some of the complicated details of handling HTTP requests.


3. What concepts from this chapter still exist underneath it?

Even when using Express, the basic Node.js HTTP concepts still exist:

HTTP requests and responses.

HTTP methods such as GET, POST, PUT, and DELETE.

URLs and routing.

Status codes.

Request and response objects.

Servers listening on ports.

4. What would become difficult if you tried to build a large application using only Node's basic HTTP API?

Building a large application using only Node.js's HTTP module would require more manual work.