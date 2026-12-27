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

  ## Internship

This project was built during the remote [Node.js internship](https://www.skill-me-intern.in/internships/nodejs-backend?utm_source=github&utm_medium=readme&utm_campaign=project_readme) at [SkillMe](https://www.skill-me-intern.in/?utm_source=github&utm_medium=readme). Each weekly milestone was reviewed and approved by the SkillMe team.

[![SkillMe Node.js internship](https://img.shields.io/static/v1?label=SkillMe&message=Node.js%20internship&color=4f46e5)](https://www.skill-me-intern.in/portfolio.html?student_id=4507)

Verified Proof of Work: https://www.skill-me-intern.in/portfolio.html?student_id=4507
Copy README section 📋
