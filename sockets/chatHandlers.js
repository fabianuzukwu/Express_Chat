const { getRooms } = require('../data/database')
const { leaveRoom, joinRoom, sendChatMessage, createRoom } = require('../controllers/chatController')

function registerChatHandlers(io, socket) {
    socket.emit('rooms', getRooms())

    socket.on('join room', (data) => {
        joinRoom(socket, data)
    })

    socket.on('chat message', (text) => {
        sendChatMessage(io, socket, text)
    })

    socket.on('create room', (roomName) => {
        createRoom(io, socket, roomName)
    })

    socket.on('disconnect', () => {
        leaveRoom(socket)
    })
}

module.exports = registerChatHandlers