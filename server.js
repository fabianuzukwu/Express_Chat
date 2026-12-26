const express = require('express')
const app = express()

app.use(express.static('public'))
app.use(express.json())

const messages = []

app.get('/api/messages', (req, res) => {
    res.status(200).json({
        data: messages
    })
})

app.post('/api/messages', (req, res) => {
    const {name, text} = req.body

    if( !text?.trim() || !name?.trim()) {
        return res.status(400).json({
            message: 'Name and Text are required'
        })
    }

    const message = {
        name,
        text,
        time: new Date()
    }

    messages.push(message)
    res.status(201).json({
        message: 'New message created',
        data: message
    })
})

app.listen(3000, () => {
    console.log('Server is running on port: 3000')
})