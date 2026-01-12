const express = require('express')
const mongoose = require('mongoose')
require('dotenv').config()

const BookRouter = require('./routes/book.route')
const LibRouter = require('./routes/librarian.route')
const StuRouter = require('./routes/student.route')
const TransRoute = require('./routes/transection.route')

const app = express()
app.use(express.json())

const PORT = process.env.PORT || 3000

mongoose.connect(process.env.mongourl)
  .then(() => {
    console.log('MongoDB connected')
    app.use(express.json())

    app.use('/books', BookRouter)
    app.use('/librarians', LibRouter)
    app.use('/students', StuRouter)
    app.use('/transactions', TransRoute)

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`)
    })
  })
  .catch((err) => {
    console.error('MongoDB connection failed:', err.message)
  })
