import express from 'express'

const app = express()

// middleware
app.use(express.json())


// apis

// get api
// syntax
/**
 * server: your application server like aap
 * method: get, post, put, delete, patch
 * name: '/', '/users'
 * controller: it is a function that controls the flow of your api
 * server.method(name, controller)
 */

let users = []

// read
app.get('/', (req, res) => {
    res.send('working')
})

app.get('/users', (req, res) => {
    res.send(users)
})

// create
app.post('/create', (req, res) => {
    let { id, username, password } = req.body;

    users.push({id, username, password})

    res.status(201).send('user created!')

})

// delete
app.delete('/delete/:id', (req, res) => {
    let { id } = req.params;
    id = Number.parseInt(id);

    let updatedUsers = users.filter((user)=> user.id !== id)
    users = updatedUsers;
    res.send(users)
})

// update
app.put('/update/:id', (req, res) => {
    let { id } = req.params;
    id = Number.parseInt(id);

    let { username, password } = req.body;

    let updatedUsers = users.map((user) => user.id === id ? ({ ...user, username, password }) : user);

    users = updatedUsers

    res.send(users)
})

app.listen(8000, () => {
    console.log('server is running on port 8000')
})