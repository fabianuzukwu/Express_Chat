const users = new Map();

function setUser ( socketId, name, room ) {
    users.set( socketId, {
        name: name,
        room: room
    } );
}

function removeUser ( socketId ) {
    users.delete( socketId );
}

function getUsersInRoom ( room ) {
    const names = [];

    for ( const user of users.values() ) {
        if ( user.room === room ) {
            names.push( user.name );
        }
    }

    return names;
}

module.exports = {
    setUser,
    removeUser,
    getUsersInRoom
};