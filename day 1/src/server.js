const http = require('http')

const USERS = [
    {
        username: 'om',
        password: 'om@123'
    },
    {
        username: 'rahul',
        password: 'rahul@345'
    }
]


const server = http.createServer((req, res) => {
    console.log('server created!')
    
    if(req.url == '/') res.end(JSON.stringify({
        message: 'hello server'
    }))

    if (req.url == '/users') res.end(JSON.stringify({
        message: 'users data',
        data: USERS
    }))
    else res.end("404 url not found")

})

server.listen(3000, () => {
    console.log('server is running on port 3000')
})