const { getRooms } = require( '../data/database' );
const { leaveRoom, joinRoom, sendChatMessage, createRoom, startTyping, stopTyping, reactToMessage } = require( '../controllers/chatController' );

function registerChatHandlers ( io, socket ) {
    socket.emit( 'rooms', getRooms() );

    socket.on( 'join room', ( data ) => {
        joinRoom( io, socket, data );
    } );

    socket.on( 'chat message', ( text ) => {
        sendChatMessage( io, socket, text );
    } );

    socket.on( 'create room', ( roomName ) => {
        createRoom( io, socket, roomName );
    } );

    socket.on( 'typing', () => {
        startTyping( socket );
    } );

    socket.on( 'stop typing', () => {
        stopTyping( socket );
    } );

    socket.on( 'disconnect', () => {
        leaveRoom( io, socket );
    } );

    socket.on( 'react', ( data ) => {
        reactToMessage( io, socket, data );
    } );
}

module.exports = registerChatHandlers;