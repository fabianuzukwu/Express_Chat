# ChatPulse

A real-time chat app built with Node.js, Express, Socket.IO and SQLite.

## Features

- Chat rooms, including creating new ones
- Message history that survives restarts
- Live online users and typing indicator
- Emoji reactions
- Server-side validation

## Setup

1. Install Node.js
2. Clone this repository and open the folder
3. Run `npm install`
4. Run `node server.js`
5. Open http://localhost:3000 in two tabs

## Screenshots

![Chat rooms](screenshots/chat.png)
![Typing indicator](screenshots/typing.png)

## Socket Events

| Event | Sent by | Data | Purpose |
| --- | --- | --- | --- |
| join room | client | { name, room } | Join or switch room |
| history | server | [ { name, text, time } ] | Recent messages |
| chat message | client | text | Send a message |
| chat message | server | { name, text, time } | New message |
| notice | server | text | Joined or left |
| error message | server | text | What went wrong |
| create room | client | room name | Create a room |
| rooms | server | [ name ] | All rooms |
| room created | server | room name | Move the creator |
| room users | server | [ name ] | Who is in the room |
| typing | client | none | Started typing |
| typing | server | { id, name } | Someone is typing |
| stop typing | client | none | Stopped typing |
| stop typing | server | socket id | Remove indicator |
| react | client | { messageId, emoji } | Add or remove a reaction |
| reaction update | server | { messageId, counts } | New reaction counts |

## HTTP Endpoints

- GET /api/messages?room=General returns recent messages
- POST /api/messages saves a message (room, name, text)

  ## Internship

This project was built during the remote [Node.js internship](https://www.skill-me-intern.in/internships/nodejs-backend?utm_source=github&utm_medium=readme&utm_campaign=project_readme) at [SkillMe](https://www.skill-me-intern.in/?utm_source=github&utm_medium=readme). Each weekly milestone was reviewed and approved by the SkillMe team.

[![SkillMe Node.js internship](https://img.shields.io/static/v1?label=SkillMe&message=Node.js%20internship&color=4f46e5)](https://www.skill-me-intern.in/portfolio.html?student_id=4507)

Verified Proof of Work: https://www.skill-me-intern.in/portfolio.html?student_id=4507
