function isValidName(name) {
    if (typeof name !== 'string') {
        return false
    }
    if (!name.trim() || name.trim().length > 30) {
        return false
    }
    return true
}

function getTextError(text) {
    if (typeof text !== 'string' || !text.trim()) {
        return 'Message cannot be empty'
    }
    if (text.trim().length > 500) {
        return 'Message must be 500 characters or fewer'
    }
    return null
}

function isValidRoomName(name) {
    if (typeof name !== 'string') {
        return false
    }
    return /^[A-Za-z0-9-]{1,20}$/.test(name)
}

const emojis = ['👍', '❤️', '😂']

module.exports = { isValidName, getTextError, isValidRoomName, emojis }