const reactions = new Map()

function getReactions(messageId) {
    const counts = {}
    const saved = reactions.get(messageId)

    for (const emoji in saved) {
        counts[emoji] = saved[emoji].length
    }

    return counts
}

function toggleReaction(messageId, emoji, name) {
    if (!reactions.has(messageId)) {
        reactions.set(messageId, {})
    }

    const saved = reactions.get(messageId)

    if (!saved[emoji]) {
        saved[emoji] = []
    }

    if (saved[emoji].includes(name)) {
        saved[emoji] = saved[emoji].filter((person) => person !== name)
    } else {
        saved[emoji].push(name)
    }

    return getReactions(messageId)
}

module.exports = { getReactions, toggleReaction }