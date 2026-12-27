const { saveMessage, getRecentMessages, getRooms, addRoom } = require('../data/database')
const { isValidName, getTextError, isValidRoomName } = require('../utils/validate')

function leaveRoom(socket) {
    const room = socket.data.room

    if (room) {
        socket.leave(room)
        socket.to(room).emit('notice', `${socket.data.name} left`)
        socket.data.room = null
    }
}

function joinRoom(socket, data) {
    try {
        if (!data || !isValidName(data.name) || !getRooms().includes(data.room)) {
            socket.emit('error message', 'Invalid name or room')
            return
        }

        const history = getRecentMessages(data.room)

        if (socket.data.room !== data.room) {
            leaveRoom(socket)

            socket.join(data.room)
            socket.data.name = data.name.trim()
            socket.data.room = data.room

            socket.to(data.room).emit('notice', `${socket.data.name} joined`)
        }

        socket.emit('history', history)
    } catch (error) {
        console.error(error)
        socket.emit('error message', 'Could not join the room')
    }
}

function sendChatMessage(io, socket, text) {
    try {
        if (!socket.data.room) {
            socket.emit('error message', 'Join a room first')
            return
        }

        const textError = getTextError(text)
        if (textError) {
            socket.emit('error message', textError)
            return
        }

        const message = saveMessage(socket.data.room, socket.data.name, text.trim())
        io.to(socket.data.room).emit('chat message', message)
    } catch (error) {
        console.error(error)
        socket.emit('error message', 'Could not send the message')
    }
}

function createRoom(io, socket, roomName) {
    try {
        if (!isValidRoomName(roomName)) {
            socket.emit('error message', 'Use 1 to 20 letters, numbers or hyphens')
            return
        }

        if (!addRoom(roomName)) {
            socket.emit('error message', 'That room already exists')
            return
        }

        io.emit('rooms', getRooms())
        socket.emit('room created', roomName)
    } catch (error) {
        console.error(error)
        socket.emit('error message', 'Could not create the room')
    }
}

module.exports = { leaveRoom, joinRoom, sendChatMessage, createRoom }