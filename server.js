const express = require('express')
const http = require('http')
const { Server } = require('socket.io')
const messageRoutes = require('./routes/messageRoutes')
const registerChatHandlers = require('./sockets/chatHandlers')

const app = express()
const server = http.createServer(app)
const io = new Server(server)

app.use(express.static('public'))
app.use(express.json())
app.use('/api/messages', messageRoutes)

io.on('connection', (socket) => {
    registerChatHandlers(io, socket)
})

server.listen(3000, () => {
    console.log('Server is running on port: 3000')
})