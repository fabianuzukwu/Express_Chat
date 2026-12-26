# Express Chat

A simple chat app built with Express, where people can post and read messages in the browser. Built as my Week 1 task for the Skill Me internship.

## Features

- Post a message with your name
- See each message with the sender and time
- Empty messages are rejected (status 400)
- New messages appear automatically every 3 seconds (polling)

## Tech Stack

Node.js, Express, HTML, CSS, JavaScript

## How to Run

1. Clone this repository and open the folder
2. Run `npm install`
3. Run `node server.js`
4. Open http://localhost:3000

## API Endpoints

| Method | Route | Description |
| --- | --- | --- |
| GET | /api/messages | Returns all messages |
| POST | /api/messages | Adds a message (body: name, text) |

## Limitations

- Messages are stored in memory, so they are lost when the server restarts
- The page checks for new messages every 3 seconds, so they are not instant