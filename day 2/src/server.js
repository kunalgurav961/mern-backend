const express = require('express');
let USERS = [
    {
        username: 'om',
        password: 'om@123'
    },
    {
        username: 'rahul',
        password: 'rahul@345'
    }
]

const app = express();

// middle ware
app.use(express.json())

// api '/'
app.get('/', (req, res) => [
    res.send('hello')
])

// api '/users'
app.get('/users', (req, res) => {
    return res.send({ message: "users", USERS })
})

// api post '/create'
app.post('/create', (req, res) => {
    let { username, password } = req.body

    USERS.push({ username, password })
    res.status(201).json({
        msg: 'user created',
        USERS
    })
})


app.listen(3000, () => {
    console.log('express server')
})