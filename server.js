const express = require( 'express' );
const http = require( 'http' );
const { Server } = require( 'socket.io' );
const messages = require( './data/messages' );
const messageRoutes = require( './routes/messageRoutes' );

const app = express();
const server = http.createServer( app );
const io = new Server( server );

app.use( express.static( 'public' ) );
app.use( express.json() );
app.use( '/api/messages', messageRoutes );

io.on( 'connection', ( socket ) => {
    console.log( 'A user connected' );

    socket.on( 'join', ( name ) => {
        if ( typeof name !== 'string' || !name.trim() )
            return;

        socket.data.name = name.trim();
        socket.emit( 'history', messages );
        socket.broadcast.emit( 'notice', `${ socket.data.name } joined` );
    } );

    socket.on( 'chat message', ( text ) => {
        if ( !socket.data.name || typeof text !== 'string' || !text.trim() )
            return;

        const message = {
            name: socket.data.name,
            text: text.trim(),
            time: new Date()
        };
        messages.push( message );
        io.emit( 'chat message', message );
    } );

    socket.on( 'disconnect', () => {
        console.log( 'A user disconnected' );

        if ( socket.data.name ) {
            socket.broadcast.emit( 'notice', `${ socket.data.name } left` );
        }
    } );
} );

server.listen( 3000, () => {
    console.log( 'Server is running on port: 3000' );
} );