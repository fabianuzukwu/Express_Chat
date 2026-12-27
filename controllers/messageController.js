const { saveMessage, getRecentMessages, getRooms } = require( '../data/database' );
const { isValidName, getTextError } = require( '../utils/validate' );

function getMessages ( req, res ) {
    try {
        let room = req.query.room;
        if ( !room ) {
            room = 'General';
        }

        if ( !getRooms().includes( room ) ) {
            return res.status( 400 ).json( {
                message: 'Unknown room'
            } );
        }

        res.status( 200 ).json( {
            data: getRecentMessages( room )
        } );
    } catch ( error ) {
        console.error( error );
        res.status( 500 ).json( {
            message: 'Could not load messages'
        } );
    }
}

function createMessage ( req, res ) {
    try {
        const { room, name, text } = req.body;

        if ( !getRooms().includes( room ) || !isValidName( name ) || getTextError( text ) ) {
            return res.status( 400 ).json( {
                message: 'Invalid room, name or text'
            } );
        }

        const message = saveMessage( room, name.trim(), text.trim() );
        res.status( 201 ).json( {
            message: 'New message created', data: message
        } );
    } catch ( error ) {
        console.error( error );
        res.status( 500 ).json( {
            message: 'Could not save message'
        } );
    }
}

module.exports = { getMessages, createMessage };