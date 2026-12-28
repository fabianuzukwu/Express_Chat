const { saveMessage, getRecentMessages, getRooms, addRoom, messageExists } = require( '../data/database' );
const { setUser, removeUser, getUsersInRoom } = require( '../data/users' );
const { getReactions, toggleReaction } = require( '../data/reactions' );
const { isValidName, getTextError, isValidRoomName, emojis } = require( '../utils/validate' );

function sendRoomUsers ( io, room ) {
    io.to( room ).emit( 'room users', getUsersInRoom( room ) );
}

function stopTyping ( socket ) {
    if ( socket.data.room ) {
        socket.to( socket.data.room ).emit( 'stop typing', socket.id );
    }
}

function startTyping ( socket ) {
    if ( socket.data.room ) {
        socket.to( socket.data.room ).emit( 'typing', {
            id: socket.id,
            name: socket.data.name
        } );
    }
}

function leaveRoom ( io, socket ) {
    const room = socket.data.room;

    if ( room ) {
        stopTyping( socket );
        socket.leave( room );
        removeUser( socket.id );
        socket.to( room ).emit( 'notice', `${ socket.data.name } left` );
        socket.data.room = null;
        sendRoomUsers( io, room );
    }
}

function joinRoom ( io, socket, data ) {
    try {
        if ( !data || !isValidName( data.name ) || !getRooms().includes( data.room ) ) {
            socket.emit( 'error message', 'Invalid name or room' );
            return;
        }

        const history = getRecentMessages( data.room );

        for ( const msg of history ) {
            msg.reactions = getReactions( msg.id );
        }

        if ( socket.data.room !== data.room ) {
            leaveRoom( io, socket );

            socket.join( data.room );
            socket.data.name = data.name.trim();
            socket.data.room = data.room;
            setUser( socket.id, socket.data.name, data.room );

            socket.to( data.room ).emit( 'notice', `${ socket.data.name } joined` );
            sendRoomUsers( io, data.room );
        }

        socket.emit( 'history', history );
    } catch ( error ) {
        console.error( error );
        socket.emit( 'error message', 'Could not join the room' );
    }
}

function sendChatMessage ( io, socket, text ) {
    try {
        if ( !socket.data.room ) {
            socket.emit( 'error message', 'Join a room first' );
            return;
        }

        const textError = getTextError( text );
        if ( textError ) {
            socket.emit( 'error message', textError );
            return;
        }

        const message = saveMessage( socket.data.room, socket.data.name, text.trim() );
        io.to( socket.data.room ).emit( 'chat message', message );
    } catch ( error ) {
        console.error( error );
        socket.emit( 'error message', 'Could not send the message' );
    }
}

function createRoom ( io, socket, roomName ) {
    try {
        if ( !isValidRoomName( roomName ) ) {
            socket.emit( 'error message', 'Use 1 to 20 letters, numbers or hyphens' );
            return;
        }

        if ( !addRoom( roomName ) ) {
            socket.emit( 'error message', 'That room already exists' );
            return;
        }

        io.emit( 'rooms', getRooms() );
        socket.emit( 'room created', roomName );
    } catch ( error ) {
        console.error( error );
        socket.emit( 'error message', 'Could not create the room' );
    }
}

function reactToMessage ( io, socket, data ) {
    try {
        const room = socket.data.room;

        if ( !room || !data || !emojis.includes( data.emoji ) ||
            !Number.isInteger( data.messageId ) || !messageExists( data.messageId, room ) ) {
            socket.emit( 'error message', 'Invalid reaction' );
            return;
        }

        const counts = toggleReaction( data.messageId, data.emoji, socket.data.name );
        io.to( room ).emit( 'reaction update', { messageId: data.messageId, counts: counts } );
    } catch ( error ) {
        console.error( error );
        socket.emit( 'error message', 'Could not add the reaction' );
    }
}

module.exports = { leaveRoom, joinRoom, sendChatMessage, createRoom, startTyping, stopTyping, reactToMessage };