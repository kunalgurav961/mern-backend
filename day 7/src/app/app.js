import express from 'express'
import authRotuer from '../routes/auth.routes.js';

const app = express()

app.use(express.json())

app.use('/api/auth', authRotuer)

app.get('/api', (req, res) => {
    console.log('api is working...')
    res.send('api is working...')
})

export default app;