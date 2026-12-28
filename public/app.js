
let nickname = '';
while ( !nickname || nickname.length > 30 ) {
    nickname = ( prompt( 'Choose a nickname (up to 30 characters)' ) || '' ).trim();
}


const socket = io();
const roomSelect = document.getElementById( 'room' );
const roomForm = document.getElementById( 'room-form' );
const newRoomInput = document.getElementById( 'new-room' );
const userList = document.getElementById( 'users' );
const messageList = document.getElementById( 'messages' );
const typingText = document.getElementById( 'typing' );
const chatForm = document.getElementById( 'chat-form' );
const textInput = document.getElementById( 'text' );
const sendButton = document.getElementById( 'send' );
const errorText = document.getElementById( 'error' );

const emojis = [ '👍', '❤️', '😂' ];
const typingUsers = new Map();
let isTyping = false;
let typingTimer;


function stopTyping () {
    clearTimeout( typingTimer );
    if ( isTyping ) {
        socket.emit( 'stop typing' );
        isTyping = false;
    }
}

function showTyping () {
    const names = Array.from( typingUsers.values() );

    if ( names.length === 0 ) {
        typingText.textContent = '';
    } else if ( names.length === 1 ) {
        typingText.textContent = `${ names[ 0 ] } is typing...`;
    } else {
        typingText.textContent = `${ names.join( ', ' ) } are typing...`;
    }
}

function joinRoom () {
    stopTyping();
    typingUsers.clear();
    showTyping();
    userList.textContent = '';
    messageList.textContent = '';
    errorText.textContent = '';
    socket.emit( 'join room', { name: nickname, room: roomSelect.value } );
}

function addItem ( list, content, className ) {
    const item = document.createElement( 'li' );
    item.textContent = content;
    if ( className ) {
        item.classList.add( className );
    }
    list.appendChild( item );
    list.scrollTop = list.scrollHeight;
}

function showReactions ( item, counts ) {
    for ( const button of item.querySelectorAll( '.reaction' ) ) {
        const emoji = button.dataset.emoji;

        if ( counts[ emoji ] ) {
            button.textContent = `${ emoji } ${ counts[ emoji ] }`;
        } else {
            button.textContent = emoji;
        }
    }
}

function addMessage ( msg ) {
    const time = new Date( msg.time ).toLocaleTimeString();
    const item = document.createElement( 'li' );
    item.dataset.id = msg.id;

    if ( msg.name === nickname ) {
        item.classList.add( 'mine' );
    } else {
        item.classList.add( 'other' );
    }

    const content = document.createElement( 'p' );
    content.textContent = `[${ time }] ${ msg.name }: ${ msg.text }`;
    item.appendChild( content );

    for ( const emoji of emojis ) {
        const button = document.createElement( 'button' );
        button.type = 'button';
        button.classList.add( 'reaction' );
        button.dataset.emoji = emoji;
        button.addEventListener( 'click', () => {
            socket.emit( 'react', { messageId: msg.id, emoji: emoji } );
        } );
        item.appendChild( button );
    }

    showReactions( item, msg.reactions || {} );
    messageList.appendChild( item );
    messageList.scrollTop = messageList.scrollHeight;
}


socket.on( 'connect', joinRoom );

socket.on( 'history', ( messages ) => {
    messageList.textContent = '';
    for ( const msg of messages ) {
        addMessage( msg );
    }
} );

socket.on( 'chat message', ( msg ) => {
    addMessage( msg );
} );

socket.on( 'notice', ( notice ) => {
    addItem( messageList, notice, 'notice' );
} );

socket.on( 'error message', ( message ) => {
    errorText.textContent = message;
} );

socket.on( 'room users', ( names ) => {
    userList.textContent = '';
    for ( const name of names ) {
        addItem( userList, name );
    }
} );

socket.on( 'typing', ( user ) => {
    typingUsers.set( user.id, user.name );
    showTyping();
} );

socket.on( 'stop typing', ( id ) => {
    typingUsers.delete( id );
    showTyping();
} );

socket.on( 'reaction update', ( data ) => {
    const item = messageList.querySelector( `li[data-id="${ data.messageId }"]` );

    if ( item ) {
        showReactions( item, data.counts );
    }
} );

socket.on( 'rooms', ( rooms ) => {
    const current = roomSelect.value;
    roomSelect.textContent = '';

    for ( const room of rooms ) {
        const option = document.createElement( 'option' );
        option.textContent = room;
        roomSelect.appendChild( option );
    }

    roomSelect.value = current;
} );

socket.on( 'room created', ( room ) => {
    newRoomInput.value = '';
    roomSelect.value = room;
    joinRoom();
} );


roomSelect.addEventListener( 'change', joinRoom );

roomForm.addEventListener( 'submit', ( event ) => {
    event.preventDefault();
    errorText.textContent = '';
    socket.emit( 'create room', newRoomInput.value.trim() );
} );

textInput.addEventListener( 'input', () => {
    const empty = !textInput.value.trim();
    sendButton.disabled = empty;

    if ( empty ) {
        stopTyping();
        return;
    }

    if ( !isTyping ) {
        socket.emit( 'typing' );
        isTyping = true;
    }

    clearTimeout( typingTimer );
    typingTimer = setTimeout( stopTyping, 1500 );
} );

chatForm.addEventListener( 'submit', ( event ) => {
    event.preventDefault();
    errorText.textContent = '';

    if ( !textInput.value.trim() ) {
        return;
    }

    socket.emit( 'chat message', textInput.value );
    stopTyping();

    if ( textInput.value.length <= 500 ) {
        textInput.value = '';
        sendButton.disabled = true;
    }
} );