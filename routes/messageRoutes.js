const express = require( 'express' );
const messages = require( '../data/messages' );

const router = express.Router();

router.get( '/', ( req, res ) => {
    res.status( 200 ).json( {
        data: messages
    } );
} );

router.post( '/', ( req, res ) => {
    const { name, text } = req.body;

    if ( !name || !name.trim() || !text || !text.trim() ) {
        return res.status( 400 ).json( {
            message: 'Name and text are required'
        } );
    }

    const message = {
        name, text, time: new Date()
    };
    messages.push( message );

    res.status( 201 ).json( {
        message: 'New message created', data: message
    } );
} );

module.exports = router;