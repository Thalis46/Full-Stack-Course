const express =require('express')
const colors =require('colors')
const dotenv = require('dotenv').config()
const { errorHandler } = require('./middleware/errorMiddleware')
const connectdb = require('./config/db')
const port = process.env.PORT

connectdb()

const app  = express()

app.use(express.json())
app.use(express.urlencoded( {extended:false} ))

app.use('/api/notes', require('./routes/notebookRoutes'))
app.use('/api/users', require('./routes/userRoutes'))

app.use(errorHandler)

app.listen(port, () => console.log(`Server run on port ${port}`))
